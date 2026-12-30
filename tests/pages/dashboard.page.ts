import Page from './page';

type ChartSlice = { label: string; count: number };

export const subUnitChart = 'Employee Distribution by Sub Unit';
export const locationChart = 'Employee Distribution by Location';
export const unassignedLabel = 'Unassigned';

const employeesApi = '/web/index.php/api/v2/dashboard/employees';
const chartWidget = (title: string) => `//p[text()="${title}"]/ancestor::div[hr][1]`;
const chart = (title: string) => chartWidget(title) + '//canvas';
const legend = (title: string) => chartWidget(title) + '//ul';
const legendLabels = (title: string) => legend(title) + '/li';
const tooltipPercentage = (label: string) => `//span[@id="oxd-pie-chart-tooltip" and span[text()="${label}"]]//p`;

export class DashboardPage extends Page {
    async getChart(title: string) {
        return await super.getElement(chart(title));
    }

    async getLegend(title: string) {
        return await super.getElement(legend(title));
    }

    async getLegendLabels(title: string) {
        return await super.getElement(legendLabels(title));
    }

    async getTooltipPercentage(label: string) {
        return await super.getElement(tooltipPercentage(label));
    }

    async getSubUnits() {
        return await this.getSlices('/subunit', 'subunit');
    }

    async getLocations() {
        return await this.getSlices('/locations', 'location');
    }

    private async getSlices(path: string, nameField: string): Promise<ChartSlice[]> {
        const { data, meta } = await super.sendGetRequest(employeesApi + path);
        const slices = data.map((item: any) => ({ label: item[nameField].name, count: item.count }));
        if (meta.unassignedEmployeeCount > 0) {
            slices.push({ label: unassignedLabel, count: meta.unassignedEmployeeCount });
        }
        return slices;
    }

    async getPercentages(title: string, slices: ChartSlice[]) {
        const chartElement = await this.getChart(title);
        await super.waitForLocator(await this.getLegend(title));
        const { width, height } = await super.getSize(chartElement);
        const radius = Math.min(width, height) / 2 * 0.8;
        const total = slices.reduce((sum, slice) => sum + slice.count, 0);

        const percentages: number[] = [];
        let countBefore = 0;
        for (const { label, count } of slices) {
            // slices go clockwise from the top, hover on the middle of each one
            const angle = (countBefore + count / 2) / total * 2 * Math.PI;
            let texts: string[];
            // the tooltip does not appear while the chart is still being drawn, so repeat the hover
            do {
                await super.hoverLocator(chartElement, {
                    x: width / 2 + radius * Math.sin(angle),
                    y: height / 2 - radius * Math.cos(angle),
                });
                texts = await super.getTexts(await this.getTooltipPercentage(label));
            } while (texts.length === 0);
            percentages.push(parseFloat(texts[0].replace('(', '')));
            countBefore += count;
        }
        return percentages;
    }
}
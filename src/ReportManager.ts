
    import * as fs from "fs";
    import * as path from "path";
    import { ReportAdapter } from "./ReportAdapter";
    import { JsonReportAdapter } from "./JsonReportAdapter";
    import { CsvReportAdapter } from "./CsvReportAdapter";
    import { XmlReportAdapter } from "./XmlReportAdapter";
    import { AnalyzerFacade } from "./AnalyzerFacade";

    export class ReportManager {
      private format: string;

      constructor(format: string) {
        this.format = format;
      }

      public generateReport(targetPath: string): void {
        try {
          const adapter = this.createAdapter();
          const facade = new AnalyzerFacade(adapter);
          const content = facade.generateReport(targetPath);

          const reportsDir = "reports";

          if (!fs.existsSync(reportsDir)) {
            fs.mkdirSync(reportsDir);
          }

          const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
          const fileName = `report-${timestamp}.${this.format}`;
          const filePath = path.join(reportsDir, fileName);

          fs.writeFileSync(filePath, content, "utf-8");

          console.log(`Report generated successfully: ${filePath}`);
        } catch (error) {
          console.error("Failed to generate report:", error);
        }
      }

      private createAdapter(): ReportAdapter {
        if (this.format === "json") {
          return new JsonReportAdapter();
        }

        if (this.format === "csv") {
          return new CsvReportAdapter();
        }

        if (this.format === "xml") {
          return new XmlReportAdapter();
        }

        throw new Error(`Unsupported format: ${this.format}`);
      }
    }

    import { DirectoryReport } from "./DirectoryReport";
    import { ReportAdapter } from "./ReportAdapter";

    export class CsvReportAdapter implements ReportAdapter {
      public export(report: DirectoryReport): string {
        const lines: string[] = [];

        lines.push("Metric,Value");
        lines.push(`Total Files,${report.files}`);
        lines.push(`Total Directories,${report.directories}`);
        lines.push(`Total Size (bytes),${report.totalSize}`);
        lines.push("Extension,Count");

        for (const extension in report.extensions) {
          lines.push(`${extension},${report.extensions[extension]}`);
        }

        return lines.join("\n");
      }
    }
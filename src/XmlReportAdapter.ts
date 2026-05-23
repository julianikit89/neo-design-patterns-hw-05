
    import { DirectoryReport } from "./DirectoryReport";
    import { ReportAdapter } from "./ReportAdapter";

    export class XmlReportAdapter implements ReportAdapter {
      public export(report: DirectoryReport): string {
        const extensionLines = Object.entries(report.extensions)
          .map(([extension, count]) => `    <extension name="${extension}" count="${count}"/>`)
          .join("\n");

        return `<?xml version="1.0" encoding="UTF-8"?>
    <report>
      <files>${report.files}</files>
      <directories>${report.directories}</directories>
      <totalSize>${report.totalSize}</totalSize>
      <extensions>
    ${extensionLines}
      </extensions>
    </report>`;
      }
    }
    import * as fs from "fs";
    import * as path from "path";
    import { DirectoryReport } from "./DirectoryReport";

    export class DirectoryAnalyzer {
      public analyze(dirPath: string): DirectoryReport {
        const report: DirectoryReport = {
          files: 0,
          directories: 0,
          totalSize: 0,
          extensions: {}
        };

        this.scanDirectory(dirPath, report);

        return report;
      }

      private scanDirectory(dirPath: string, report: DirectoryReport): void {
        const entries = fs.readdirSync(dirPath, { withFileTypes: true });

        for (const entry of entries) {
          const fullPath = path.join(dirPath, entry.name);

          if (entry.isDirectory()) {
            report.directories += 1;
            this.scanDirectory(fullPath, report);
          }

          if (entry.isFile()) {
            const stats = fs.statSync(fullPath);
            const extension = path.extname(entry.name) || "no-extension";

            report.files += 1;
            report.totalSize += stats.size;
            report.extensions[extension] = (report.extensions[extension] || 0) + 1;
          }
        }
      }
    }
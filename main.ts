import { Notice, Plugin } from "obsidian";
import { reportText, SCANNERS } from "../../src/scanners";
export default class FreeScoutPlugin extends Plugin {
  onload(): void {
    const scanner = SCANNERS["conflict-scout"];
    this.addCommand({ id: "scan-conflict-scout", name: scanner.command, callback: () => new Notice(reportText("conflict-scout", scanner.run(this.app)), 12000) });
  }
}
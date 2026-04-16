import { Component, OnInit } from "@angular/core";

import { PromptSummary } from "../../models/prompt.model";
import { PromptService } from "../../services/prompt.service";

@Component({
  selector: "app-prompt-list",
  templateUrl: "./prompt-list.component.html",
  styleUrls: ["./prompt-list.component.css"]
})
export class PromptListComponent implements OnInit {
  prompts: PromptSummary[] = [];
  loading = true;
  error = "";

  constructor(private readonly promptService: PromptService) {}

  ngOnInit(): void {
    this.promptService.getPrompts().subscribe({
      next: (prompts) => {
        this.prompts = prompts;
        this.loading = false;
      },
      error: () => {
        this.error = "Failed to load prompts.";
        this.loading = false;
      }
    });
  }
}

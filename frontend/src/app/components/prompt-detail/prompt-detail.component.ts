import { Component, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";

import { PromptDetail } from "../../models/prompt.model";
import { PromptService } from "../../services/prompt.service";

@Component({
  selector: "app-prompt-detail",
  templateUrl: "./prompt-detail.component.html",
  styleUrls: ["./prompt-detail.component.css"]
})
export class PromptDetailComponent implements OnInit {
  prompt: PromptDetail | null = null;
  loading = true;
  error = "";

  constructor(
    private readonly route: ActivatedRoute,
    private readonly promptService: PromptService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get("id"));
    this.promptService.getPrompt(id).subscribe({
      next: (prompt) => {
        this.prompt = prompt;
        this.loading = false;
      },
      error: () => {
        this.error = "Failed to load prompt details.";
        this.loading = false;
      }
    });
  }
}

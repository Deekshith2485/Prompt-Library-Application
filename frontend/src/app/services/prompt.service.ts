import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

import { CreatePromptPayload, PromptDetail, PromptSummary } from "../models/prompt.model";

@Injectable({ providedIn: "root" })
export class PromptService {
  private readonly apiBase = "http://localhost:8000/prompts/";

  constructor(private readonly http: HttpClient) {}

  getPrompts(): Observable<PromptSummary[]> {
    return this.http.get<PromptSummary[]>(this.apiBase);
  }

  getPrompt(id: number): Observable<PromptDetail> {
    return this.http.get<PromptDetail>(`${this.apiBase}${id}/`);
  }

  createPrompt(payload: CreatePromptPayload): Observable<PromptDetail> {
    return this.http.post<PromptDetail>(this.apiBase, payload);
  }
}

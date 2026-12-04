from datetime import date
from typing import Literal
from pydantic import BaseModel, ConfigDict, Field, HttpUrl, model_validator

class Innings(BaseModel):
    model_config = ConfigDict(extra="forbid")
    id: str
    player: Literal["Sachin", "Virat"]
    format: Literal["Test", "ODI", "T20I", "IPL"]
    date: date
    runs: int = Field(ge=0)
    balls: int | None = Field(ge=0)
    out: bool
    venue: str
    opposition: str
    location: str | None
    result: str | None
    position: int | None = Field(ge=1, le=11)
    innings: int | None = Field(ge=1, le=4)
    source: HttpUrl
    resultSource: HttpUrl | None = None
    competition: str | None = None
    stage: str | None = None
    dismissal: str | None = None
    teamRuns: int | None = Field(default=None, ge=0)
    fours: int | None = Field(default=None, ge=0)
    sixes: int | None = Field(default=None, ge=0)
    peerRuns: int | None = Field(default=None, ge=0)
    peerBalls: int | None = Field(default=None, ge=0)
    peerOuts: int | None = Field(default=None, ge=0)
    target: int | None = Field(default=None, ge=0)
    award: bool | None = None

    @model_validator(mode="after")
    def check_totals(self):
        if self.teamRuns is not None and self.runs > self.teamRuns:
            raise ValueError("Batter runs exceed team total")
        if (self.fours or 0)*4 + (self.sixes or 0)*6 > self.runs:
            raise ValueError("Boundary runs exceed batter runs")
        if self.source.scheme != "https" or (self.resultSource and self.resultSource.scheme != "https"):
            raise ValueError("HTTPS source required")
        return self


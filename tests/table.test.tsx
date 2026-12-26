import React from "react";
import { render,screen,fireEvent,cleanup } from "@testing-library/react";
import { afterEach,it,expect } from "vitest";
import Table from "@/components/Table";
afterEach(cleanup);
it("filters and paginates campaigns",()=>{render(<Table/>);fireEvent.click(screen.getByText("Next"));expect(screen.getByText("Page 2 of 2")).toBeTruthy();fireEvent.change(screen.getByPlaceholderText("Campaign or channel"),{target:{value:"no match"}});expect(screen.getByText("No matching campaigns.")).toBeTruthy()});

import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

import StatusBadge from "../components/StatusBadge";

describe("StatusBadge", () => {
    it("displays the completed task status", () => {
        render(<StatusBadge status="Completed" />);

        expect(
            screen.getByText("Completed")
        ).toBeInTheDocument();
    });
});
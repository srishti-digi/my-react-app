import { render, screen } from "@testing-library/react";
import Calendar from "../Calendar";

describe("Calendar component", () => {
    test("renders correct month and year", () => {
        render(<Calendar date="2022-10-03" />);
        expect(screen.getByText("October 2022")).toBeInTheDocument();
    });

    test("renders days of week", () => {
        render(<Calendar date="2022-10-03" />);

        const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
        days.forEach((d) => expect(screen.getByText(d)).toBeInTheDocument());
    });

    test("highlights the given date", () => {
        render(<Calendar date="2022-10-03" />);
        const highlighted = screen.getByText("3");
        expect(highlighted).toHaveClass("highlight");
    });

    test("renders correct number of calendar cells", () => {
        render(<Calendar date="2022-10-03" />);
        const cells = screen.getAllByText(/^[0-9]*$/);
        expect(cells.length).toBeGreaterThan(27);
    });
});

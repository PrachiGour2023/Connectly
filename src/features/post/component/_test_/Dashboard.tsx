import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import SimpleButton from "../Dashboard";

import '@testing-library/jest-dom/vitest'
describe('Button Component', () => {
    it('render user name', () => {
        const user = {
            id: 1,
            name: 'Prachi',
        }
        render(<SimpleButton user={user} />)
        expect(screen.getByText('Prachi')).toBeInTheDocument()
    })

    it('render edit button element when user is admin', () => {
        const user = {
            id: 1,
            name: 'Prachi',
            isAdmin: true
        }
        render(<SimpleButton user={user} />)

        const buttonEdit = screen.getByRole('button')
        expect(buttonEdit).toBeInTheDocument();
        expect(buttonEdit).toHaveTextContent(/edit/i)
    })

    it('render screen when button does not exist when user is not admin', () => {
        const user = {
            id: 1,
            name: 'Prachi',
        }
        render(<SimpleButton user={user} />)

        const button = screen.queryByRole('button')
        expect(button).not.toBeInTheDocument();
    })
})
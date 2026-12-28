import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Hero from "../src/landing_page/home/Hero.jsx";


describe("Hero Component", ()=>{
    test("render hero image", ()=>{
        render(<Hero/>);
        const heroImage = screen.getByAltText("Hero Image");
        expect(heroImage).toBeInTheDocument();
        expect(heroImage).toHaveAttribute("src", "media/images/homeHero.png");
    })

    test("renders signup button", ()=>{
        render(<Hero/>);
        const signupButton = screen.getByRole("button", { name : "Sign up for free"});
        expect(signupButton).toBeInTheDocument();
        expect(signupButton).toHaveClass("bg-primary");
    })
})



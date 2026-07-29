import { render, screen } from "@testing-library/react";
import Navbar from "./Navbar";

describe("Navbar", () => {
  test("deve renderizar o nome da loja", () => {
    render(<Navbar />);

    expect(
      screen.getByRole("link", { name: /wb - vitrine wa/i })
    ).toBeInTheDocument();
  });

  test("deve renderizar o link de início", () => {
    render(<Navbar />);

    const linkInicio = screen.getByRole("link", {
      name: /início/i,
    });

    expect(linkInicio).toBeInTheDocument();
    expect(linkInicio).toHaveAttribute("href", "/");
  });

  test("deve renderizar o link de favoritos", () => {
    render(<Navbar />);

    const linkFavoritos = screen.getByRole("link", {
      name: /lista de favoritos/i,
    });

    expect(linkFavoritos).toBeInTheDocument();
    expect(linkFavoritos).toHaveAttribute("href", "/favorites");
  });

  test("deve renderizar o botão de menu", () => {
    render(<Navbar />);

    expect(
      screen.getByRole("button", { name: /abrir menu/i })
    ).toBeInTheDocument();
  });

  test("o botão deve iniciar com o menu fechado", () => {
    render(<Navbar />);

    const botaoMenu = screen.getByRole("button", {
      name: /abrir menu/i,
    });

    expect(botaoMenu).toHaveAttribute("aria-expanded", "false");
  });

  test("deve renderizar três links", () => {
    render(<Navbar />);

    expect(screen.getAllByRole("link")).toHaveLength(3);
  });
});
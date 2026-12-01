import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import {
  FlarisProvider,
  Button,
  Switch,
  Checkbox,
  Tabs,
  Accordion,
  Dialog,
  Badge,
  Input,
  Card,
  Progress,
  Menu,
} from "../index";

describe("FlarisUI Core & Motion System", () => {
  it("renders FlarisProvider with theme, accent, and motion attributes", () => {
    render(
      <FlarisProvider theme="dark" accent="emerald" motion="none" applyToRoot={false}>
        <Button>Action</Button>
      </FlarisProvider>
    );

    const root = document.querySelector("[data-flaris-root]");
    expect(root).toHaveAttribute("data-flaris-theme", "dark");
    expect(root).toHaveAttribute("data-flaris-accent", "emerald");
    expect(root).toHaveAttribute("data-flaris-motion", "none");

    const button = screen.getByRole("button", { name: "Action" });
    expect(button).toHaveAttribute("data-flaris-animated", "false");
  });

  it("allows disabling animations per component even when provider motion is full", () => {
    render(
      <FlarisProvider motion="full" applyToRoot={false}>
        <Button>Animated</Button>
        <Button disableAnimation>Static</Button>
      </FlarisProvider>
    );

    expect(screen.getByRole("button", { name: "Animated" })).toHaveAttribute(
      "data-flaris-animated",
      "true"
    );
    expect(screen.getByRole("button", { name: "Static" })).toHaveAttribute(
      "data-flaris-animated",
      "false"
    );
  });

  it("supports disableAnimations shorthand on FlarisProvider", () => {
    render(
      <FlarisProvider disableAnimations applyToRoot={false}>
        <Switch label="Notifications" />
      </FlarisProvider>
    );

    const switchEl = screen.getByRole("switch");
    expect(switchEl).toHaveAttribute("data-flaris-animated", "false");
    fireEvent.click(switchEl);
    expect(switchEl).toHaveAttribute("aria-checked", "true");
  });

  it("toggles Checkbox and Tabs interactively", () => {
    render(
      <FlarisProvider applyToRoot={false}>
        <Checkbox label="Accept terms" />
        <Tabs.Root defaultValue="a">
          <Tabs.List>
            <Tabs.Tab value="a">Overview</Tabs.Tab>
            <Tabs.Tab value="b">Tokens</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="a">Panel A</Tabs.Panel>
          <Tabs.Panel value="b">Panel B</Tabs.Panel>
        </Tabs.Root>
      </FlarisProvider>
    );

    const cb = screen.getByRole("checkbox");
    expect(cb).toHaveAttribute("aria-checked", "false");
    fireEvent.click(cb);
    expect(cb).toHaveAttribute("aria-checked", "true");

    fireEvent.click(screen.getByRole("tab", { name: "Tokens" }));
    expect(screen.getByText("Panel B")).toBeVisible();
  });

  it("opens Accordion and Dialog cleanly", () => {
    render(
      <FlarisProvider motion="none" applyToRoot={false}>
        <Accordion.Root>
          <Accordion.Item value="item-1">
            <Accordion.Trigger>Question 1</Accordion.Trigger>
            <Accordion.Panel>Answer 1</Accordion.Panel>
          </Accordion.Item>
        </Accordion.Root>
        <Dialog.Root>
          <Dialog.Trigger render={<Button>Open Modal</Button>} />
          <Dialog.Content>
            <Dialog.Title>Settings</Dialog.Title>
            <Dialog.Description>Configure workspace</Dialog.Description>
          </Dialog.Content>
        </Dialog.Root>
      </FlarisProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: "Question 1" }));
    expect(screen.getByText("Answer 1")).toBeVisible();

    fireEvent.click(screen.getByRole("button", { name: "Open Modal" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Configure workspace")).toBeVisible();
  });

  it("renders Input label/hint and Progress description cleanly", () => {
    render(
      <FlarisProvider applyToRoot={false}>
        <Input
          label="Email"
          required
          hint="This is a hint about this input."
          placeholder="Enter your email"
        />
        <Progress
          label="Uploading Q3-report.pdf"
          description="12.4 MB, about 20 seconds left"
          value={54}
          showValue
        />
        <Progress label="Preparing export" value={null} />
        <Menu.Root>
          <Menu.Trigger render={<Button>Actions</Button>} />
          <Menu.Content>
            <Menu.Item>Profile</Menu.Item>
          </Menu.Content>
        </Menu.Root>
      </FlarisProvider>
    );

    expect(screen.getByLabelText(/Email/)).toBeInTheDocument();
    expect(screen.getByText("This is a hint about this input.")).toBeVisible();
    expect(screen.getByText("Uploading Q3-report.pdf")).toBeVisible();
    expect(screen.getByText("12.4 MB, about 20 seconds left")).toBeVisible();
    expect(screen.getByText("Preparing export")).toBeVisible();
  });

  it("renders cleanly on server (SSR / Next.js compatible)", () => {
    const html = renderToString(
      <FlarisProvider theme="light" motion="system" applyToRoot={false}>
        <Card>
          <Card.Header>
            <Card.Title>Server Rendered</Card.Title>
          </Card.Header>
          <Card.Content>
            <Badge variant="accent">SSR Ready</Badge>
            <Input placeholder="Email" />
            <Button>Submit</Button>
          </Card.Content>
        </Card>
      </FlarisProvider>
    );

    expect(html).toContain("Server Rendered");
    expect(html).toContain("SSR Ready");
    expect(html).toContain("data-flaris-root");
  });
});

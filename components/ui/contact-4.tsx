"use client";

import { useState, type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { FaArrowRight, FaSeedling } from "react-icons/fa";

interface ContactFormProps {
  badge?: string;
  headline: string;
  headlineAccent: string;
  subheadline: string;
  ctaLabel: string;
}

const defaultProps: ContactFormProps = {
  badge: "Sustainable Futures",
  headline: "Grow Your",
  headlineAccent: "Green Business",
  subheadline:
    "We partner with founders and enterprises to design eco-forward strategies that drive measurable impact.",
  ctaLabel: "Send My Request",
};

export default function ContactSolutionForm(
  props: ContactFormProps = defaultProps,
) {
  const {
    badge,
    headline,
    headlineAccent,
    subheadline,
    ctaLabel,
  } = { ...defaultProps, ...props };

  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle",
  );

  const encode = (data: Record<string, string>) =>
    new URLSearchParams(data).toString();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = encode({
      "form-name": "contact",
      fullName: String(formData.get("fullName") ?? ""),
      email: String(formData.get("email") ?? ""),
      message: String(formData.get("message") ?? ""),
      "bot-field": String(formData.get("bot-field") ?? ""),
    });

    try {
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: payload,
      });
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="bg-background flex h-full items-center justify-center px-4 py-16"
    >
      <div className="grid w-full max-w-5xl grid-cols-1 items-center gap-12 md:grid-cols-2">
        <div className="flex flex-col gap-6">
          {badge && (
            <Badge>
              <FaSeedling className="text-primary-foreground" />
              {badge}
            </Badge>
          )}

          <h1 className="text-foreground text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl">
            {headline}{" "}
            <span className="text-primary block">{headlineAccent}</span>
          </h1>

          <p className="text-muted-foreground max-w-sm text-base leading-relaxed">
            {subheadline}
          </p>

          <Separator className="border-primary/40 my-2 w-16" />
        </div>

        <Card className="bg-muted rounded-4xl shadow-sm ring-0">
          <CardContent className="flex flex-col gap-5 p-8">
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="flex flex-col gap-5"
            >
              <input type="hidden" name="form-name" value="contact" />
              <input type="hidden" name="bot-field" />
              <div className="flex flex-col gap-0.5">
                <Label
                  htmlFor="fullName"
                  className="text-foreground text-sm font-medium"
                >
                  Full Name
                </Label>
                <Input
                  id="fullName"
                  name="fullName"
                  placeholder="Alex Rivera"
                  required
                  className="bg-input focus-visible:ring-primary rounded-xl border-0 text-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,1)] focus-visible:ring-1 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)]"
                />
              </div>

              <div className="flex flex-col gap-0.5">
                <Label
                  htmlFor="email"
                  className="text-foreground text-sm font-medium"
                >
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="abc@gmail.com"
                  required
                  className="bg-input focus-visible:ring-primary rounded-xl border-0 text-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,1)] focus-visible:ring-1 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)]"
                />
              </div>

              <div className="flex flex-col gap-0.5">
                <Label
                  htmlFor="message"
                  className="text-foreground text-sm font-medium"
                >
                  Message
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="What do you want to read next? Share your ideas and feedback with us."
                  rows={4}
                  required
                  className="bg-input focus-visible:ring-primary resize-none rounded-xl border-0 text-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,1)] focus-visible:ring-1 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)]"
                />
              </div>

              <Button
                type="submit"
                disabled={status === "sending"}
                className="bg-primary text-primary-foreground hover:bg-primary/90 group mt-1 w-full rounded-xl py-5 text-sm font-semibold shadow-[inset_0_2px_0_0_rgba(255,255,255,0.5),inset_0_-2px_0_0_rgba(0,0,0,0.2)] transition-all dark:shadow-[inset_0_2px_0_0_rgba(255,255,255,0.2)]"
              >
                {status === "sending" ? "Sending…" : ctaLabel}
                <FaArrowRight className="ml-2 text-xs transition-transform group-hover:translate-x-1" />
              </Button>

              {status === "success" && (
                <p className="text-primary text-center text-sm font-medium">
                  Thanks! Your message has been sent.
                </p>
              )}
              {status === "error" && (
                <p className="text-destructive text-center text-sm font-medium">
                  Something went wrong. Please try again.
                </p>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

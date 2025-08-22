import type { Meta, StoryObj } from "@storybook/react";
import InputField from "@/app/Components/input_field";
import { useState } from "react";
import type { ComponentType } from "react";

const meta: Meta<typeof InputField> = {
  title: "Components/InputField",
  component: InputField,
};
export default meta;

type Story = StoryObj<typeof InputField>;

export const Default: Story = {
  render: () => {
    const [text, setText] = useState("");

    const Field = InputField as ComponentType<{
      label?: string;
      placeholder?: string;
      value?: string;
      onChange?: (e: any) => void;
      onClear?: () => void;
    }>;

    return (
      <Field
        label="Name"
        placeholder="Enter your name"
        value={text}
        onChange={(e) => {
          console.log("Input changed:", e.target.value);
          setText(e.target.value);
        }}
        onClear={() => {
          console.log("Cleared");
          setText("");
        }}
      />
    );
  },
};

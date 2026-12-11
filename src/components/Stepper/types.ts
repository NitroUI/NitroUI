export interface StepperItem {
  id: string;
  label: string;
}

export interface StepperProps {
  items: StepperItem[];
  activeStep: number;
  className?: string;
}

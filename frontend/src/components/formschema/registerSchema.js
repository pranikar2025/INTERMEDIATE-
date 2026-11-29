
import { z } from "zod";
export const brokerRegisterSchema = z.object({
  brokerName: z.string().min(3, "Broker name must contain at least 3 characters"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().regex(/^[0-9]{10}$/, "Enter a valid 10-digit phone number"),
  password: z.string().min(8, "Password must contain at least 8 characters")
});
export const customerRegisterSchema = z.object({
  customerName: z.string().min(3, "Customer name must contain at least 3 characters"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().regex(/^[0-9]{10}$/, "Enter a valid 10-digit phone number"),
  password: z.string().min(8, "Password must contain at least 8 characters")
});
export const truckOwnerRegisterSchema = z.object({
  ownerName: z.string().min(3, "Owner name must contain at least 3 characters"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().regex(/^[0-9]{10}$/, "Enter a valid 10-digit phone number"),
  password: z.string().min(8, "Password must contain at least 8 characters")
});
export const brokerLoginSchema = z.object({
  brokerName: z.string().min(3, "Enter a valid broker name"),
  password: z.string().min(8, "Password must contain at least 8 characters")
});
export const customerLoginSchema = z.object({
  customerName: z.string().min(3, "Enter a valid customer name"),
  password: z.string().min(8, "Password must contain at least 8 characters")
});

export const truckOwnerLoginSchema = z.object({
  ownerName: z.string().min(3, "Enter a valid owner name"),
  password: z.string().min(8, "Password must contain at least 8 characters")
});

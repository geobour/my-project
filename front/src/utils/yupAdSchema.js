import * as yup from "yup";

export const adSchema = yup.object().shape({
  title: yup
    .string()
    .required("Title is required")
    .max(155, "Title must be at most 155 characters"),
  type: yup
    .string()
    .oneOf(["rent", "buy", "exchange", "donation"], "Invalid type")
    .required("Type is required"),
  price: yup
    .number()
    .transform((value, originalValue) =>
      originalValue === "" ? undefined : value,
    )
    .typeError("Price must be a number")
    .required("Price is required")
    .min(0, "Price cannot be negative"),
  bedrooms: yup
    .number()
    .transform((value, originalValue) =>
      originalValue === "" ? undefined : value,
    )
    .typeError("Bedrooms must be a number")
    .required("Bedrooms is required")
    .min(0)
    .max(20),
  bathrooms: yup
    .number()
    .transform((value, originalValue) =>
      originalValue === "" ? undefined : value,
    )
    .typeError("Bathrooms must be a number")
    .required("Bathrooms is required")
    .min(0)
    .max(20),
  levels: yup
    .number()
    .transform((value, originalValue) =>
      originalValue === "" ? undefined : value,
    )
    .typeError("Levels must be a number")
    .required("Levels is required")
    .min(0)
    .max(10),
  areaPlaceId: yup.string().required("Area is required"),
  description: yup.string().nullable().notRequired(),
});

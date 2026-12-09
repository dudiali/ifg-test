"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import {
  useAddProductMutation,
  useGetCategoriesQuery,
} from "../api/productsApi";
import type { CreateProductRequest } from "@/types/product";
import { useAppDispatch } from "@/store/hooks";
import { addLocalProduct } from "@/store/slices/inventorySlice";

const schema: yup.ObjectSchema<CreateProductRequest> = yup.object({
  title: yup.string().required("Product name is required"),
  description: yup.string().required("Description is required"),
  category: yup.string().required("Category is required"),
  price: yup.number().typeError("Enter a valid price").min(0).required(),
  brand: yup.string().required("Brand is required"),
  stock: yup
    .number()
    .typeError("Enter a valid stock")
    .integer()
    .min(0)
    .required(),
});

interface Props {
  onClose: () => void;
}

export default function ProductFormModal({ onClose }: Props) {
  const dispatch = useAppDispatch();
  const [addProduct, { isLoading }] = useAddProductMutation();
  const { data: categories = [] } = useGetCategoriesQuery();
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateProductRequest>({
    resolver: yupResolver(schema),
    defaultValues: {
      title: "",
      description: "",
      category: "",
      price: 0,
      brand: "",
      stock: 0,
    },
  });

  const onSubmit = async (values: CreateProductRequest) => {
    setSubmitError("");

    try {
      const product = await addProduct(values).unwrap();

      dispatch(addLocalProduct(product));
      onClose();
    } catch {
      setSubmitError("Failed to add product. Please try again.");
    }
  };

  const fields = [
    { name: "title" as const, label: "Product Name", type: "text" },
    { name: "brand" as const, label: "Brand", type: "text" },
    { name: "price" as const, label: "Price", type: "number" },
    { name: "stock" as const, label: "Stock", type: "number" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Add Product</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {fields.map((field) => (
            <div key={field.name}>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                {field.label}
              </label>
              <input
                {...register(field.name, {
                  valueAsNumber: field.type === "number",
                })}
                type={field.type}
                min={field.type === "number" ? 0 : undefined}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
              />
              {errors[field.name] && (
                <p className="mt-1 text-xs text-red-600">
                  {errors[field.name]?.message}
                </p>
              )}
            </div>
          ))}

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Category
            </label>
            <select
              {...register("category")}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            >
              <option value="">Select category</option>
              {categories.map((category) => (
                <option key={category.slug} value={category.slug}>
                  {category.name}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="mt-1 text-xs text-red-600">
                {errors.category.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              {...register("description")}
              rows={3}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            {errors.description && (
              <p className="mt-1 text-xs text-red-600">
                {errors.description.message}
              </p>
            )}
          </div>

          {submitError && <p className="text-sm text-red-600">{submitError}</p>}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border px-4 py-2 text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {isLoading ? "Saving..." : "Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

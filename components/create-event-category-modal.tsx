"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTRPC } from "@/trpc/client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { Modal } from "./ui/modal";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { COLOR_OPTIONS, EMOJI_OPTIONS } from "@/constants";

import {
  EVENT_CATEGORY_VALIDATOR,
  EventCategoryForm,
} from "@/lib/validators/category-validator";

interface CreateEventCategoryModalProps extends React.PropsWithChildren {
  containerClassName?: string;
}

export const CreateEventCategoryModal = ({
  children,
  containerClassName,
}: CreateEventCategoryModalProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const queryClient = useQueryClient();

  const trpc = useTRPC();
  const { mutate: createEventCategory, isPending } = useMutation(
    trpc.category.createCategory.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: trpc.category.getEventCategories.queryKey(),
        });
        setIsOpen(false);
      },
    }),
  );

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<EventCategoryForm>({
    resolver: zodResolver(EVENT_CATEGORY_VALIDATOR),
  });

  const selectedColor = watch("color");
  const selectedEmoji = watch("emoji");

  const onSubmit = (data: EventCategoryForm) => {
    createEventCategory(data);
  };

  return (
    <>
      <div className={containerClassName} onClick={() => setIsOpen(true)}>
        {children}
      </div>

      <Modal
        showModal={isOpen}
        setShowModal={setIsOpen}
        className="max-w-xl p-8"
      >
        <div>
          <h2 className="text-lg/7 font-medium tracking-tight text-gray-950">
            New Event Category
          </h2>
          <p className="text-sm/6 text-gray-600">
            Create a new category to organize your events.
          </p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-5">
            <div>
              <Label htmlFor="name" className="mb-3">
                Name
              </Label>
              <Input
                autoFocus
                id="name"
                {...register("name")}
                placeholder="e.g. user-singup"
              />
              {errors.name ? (
                <p className="mt-1 text-sm text-red-500">
                  {errors.name.message}
                </p>
              ) : null}
            </div>

            <div>
              <Label className="mb-3">Color</Label>
              <div className="flex flex-wrap gap-3">
                {COLOR_OPTIONS.map((color) => (
                  <button
                    type="button"
                    key={color}
                    className={cn(
                      `bg-[${color}]`,
                      "size-10 rounded-full ring-2 ring-offset-2 transition-all",
                      color === selectedColor
                        ? "ring-brand-700 scale-110"
                        : "ring-transparent hover:scale-105",
                    )}
                    onClick={() => setValue("color", color)}
                  />
                ))}
              </div>
              {errors.color ? (
                <p className="mt-1 text-sm text-red-500">
                  {errors.color.message}
                </p>
              ) : null}
            </div>

            <div>
              <Label className="mb-3">Emoji</Label>
              <div className="flex flex-wrap gap-3">
                {EMOJI_OPTIONS.map(({ emoji, label }) => (
                  <button
                    type="button"
                    key={emoji}
                    className={cn(
                      "flex size-10 items-center justify-center rounded-md text-xl transition-all",
                      selectedEmoji === emoji
                        ? "ring-brand-700 bg-brand-100 scale-110 ring-2"
                        : "bg-brand-100 hover:bg-brand-200",
                    )}
                    onClick={() => setValue("emoji", emoji)}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
              {errors.emoji ? (
                <p className="mt-1 text-sm text-red-500">
                  {errors.emoji.message}
                </p>
              ) : null}
            </div>
          </div>

          <div className="mt-4 flex justify-end space-x-3 border-t pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => (setIsOpen(false), reset())}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Creating..." : "Create Category"}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
};

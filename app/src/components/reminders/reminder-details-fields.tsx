"use client";

import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { Field } from "@/components/ui/field";
import type { ReminderFormValues } from "@/lib/reminders/form";

interface Props {
  register: UseFormRegister<ReminderFormValues>;
  errors: FieldErrors<ReminderFormValues>;
}

export function ReminderDetailsFields({ register, errors }: Props) {
  return (
    <fieldset className="flex flex-col gap-4 rounded-card border border-border bg-surface p-4">
      <legend className="px-1 text-lg font-bold">Detalles (opcional)</legend>
      <p className="text-base text-fg-muted">
        Esto no aparece en los avisos; solo lo ves dentro de Sole.
      </p>
      <Field
        id="place"
        label="Dónde"
        hint="Por ejemplo: «Cesfam, sala 4»."
        maxLength={160}
        error={errors.place?.message}
        {...register("place")}
      />
      <Field
        id="companion"
        label="Quién va"
        hint="Por ejemplo: «La acompaña Andrés»."
        maxLength={120}
        error={errors.companion?.message}
        {...register("companion")}
      />
      <Field
        id="bring"
        label="Qué llevar"
        hint="Por ejemplo: «Carnet y la libreta de controles»."
        maxLength={200}
        error={errors.bring?.message}
        {...register("bring")}
      />
      <Field
        as="textarea"
        id="note"
        label="Nota"
        maxLength={500}
        error={errors.note?.message}
        {...register("note")}
      />
    </fieldset>
  );
}

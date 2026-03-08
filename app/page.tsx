"use client";

import { z } from "zod";
import { Formik } from "formik";
import { toFormikValidationSchema } from "zod-formik-adapter";
import * as formik from "formik";
import clsx from "clsx";
import { useState } from "react";

type Value = {
  task: string;
};

export default function Home() {
  const [tasks, setTasks] = useState<string[]>([]);

  const validation = z.object({
    task: z.string().min(3, "Minimum of 3 characters for each task."),
  });

  const onSubmit = (values: Value, actions: formik.FormikHelpers<Value>) => {
    setTasks((prev) => [...prev, values.task]);
    actions.resetForm();
  };

  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-4xl">Task Tracker</h1>

      <Formik
        initialValues={{
          task: "",
        }}
        onSubmit={onSubmit}
        validationSchema={toFormikValidationSchema(validation)}
      >
        {({ errors, values, handleChange, handleSubmit }) => (
          <form action="" onSubmit={handleSubmit}>
            <div className="relative mt-4">
              <label
                id="task"
                className="mb-2 block font-sf-pro text-sm font-semibold text-grey-100"
              >
                Task
              </label>
              <>
                <input
                  type="text"
                  id={"task"}
                  value={values.task}
                  name={"task"}
                  onChange={handleChange}
                  placeholder="Enter your task"
                  className={clsx(
                    `block w-full min-w-xl rounded-3xl border border-borders-default p-2.5 text-sm text-grey-100 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 focus-visible:ring-blue-500 `,
                    {
                      "border-red-500 focus:border-red-500 focus:outline-none focus:ring-red-500":
                        formik.getIn(errors, "task"),
                    },
                  )}
                />

                <p className="text-red-500 my-2">{errors.task}</p>
              </>

              <button
                type="submit"
                className="bg-amber-50 text-gray-900 py-1 px-1.5 rounded-2xl min-w-xl hover:bg-amber-100"
                disabled={Boolean(errors.task?.length)}
              >
                Add Task
              </button>
            </div>
          </form>
        )}
      </Formik>
      <div className="mt-4">
        {!tasks.length ? (
          <>
            <p>No task yet</p>
          </>
        ) : (
          <ul>
            {tasks.map((task, idx) => (
              <li key={idx}>{task}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

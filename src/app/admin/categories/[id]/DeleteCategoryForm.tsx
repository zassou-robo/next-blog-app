"use client";

import { deleteCategory } from "./actions";

type Props = {
  categoryId: number;
};

const DeleteCategoryForm: React.FC<Props> = ({ categoryId }) => {
  return (
    <form
      action={deleteCategory}
      onSubmit={(event) => {
        if (!window.confirm("このカテゴリを削除してもよろしいですか？")) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={categoryId} />

      <button
        type="submit"
        className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700"
      >
        カテゴリを削除
      </button>
    </form>
  );
};

export default DeleteCategoryForm;

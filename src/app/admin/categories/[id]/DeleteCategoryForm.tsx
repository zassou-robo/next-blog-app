"use client";

import { deleteCategory } from "./actions";

type Props = {
  categoryId: number;
};

const DeleteCategoryForm: React.FC<Props> = ({ categoryId }) => {
  return (
    <form action={deleteCategory}>
      <input type="hidden" name="id" value={categoryId} />

      <button
        type="submit"
        onClick={(event) => {
          if (!window.confirm("このカテゴリを削除してもよろしいですか？")) {
            event.preventDefault();
          }
        }}
        className="border border-red-700 bg-red-950/40 px-5 py-3 text-sm font-bold text-red-400 transition hover:bg-[#e60012] hover:text-white"
      >
        DELETE CATEGORY →
      </button>
    </form>
  );
};

export default DeleteCategoryForm;

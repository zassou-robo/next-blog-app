"use client";

import { deletePost } from "./actions";

type Props = {
  postId: number;
};

const DeletePostForm: React.FC<Props> = ({ postId }) => {
  return (
    <form
      action={deletePost}
      onSubmit={(event) => {
        if (!window.confirm("この記事を削除してもよろしいですか？")) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={postId} />

      <button
        type="submit"
        className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700"
      >
        削除する
      </button>
    </form>
  );
};

export default DeletePostForm;

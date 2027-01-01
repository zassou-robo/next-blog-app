"use client";

import { deletePost } from "./actions";

type Props = {
  postId: number;
};

const DeletePostForm: React.FC<Props> = ({ postId }) => {
  return (
    <form action={deletePost}>
      <input type="hidden" name="id" value={postId} />

      <button
        type="submit"
        onClick={(event) => {
          if (!window.confirm("この記事を削除してもよろしいですか？")) {
            event.preventDefault();
          }
        }}
        className="border border-red-700 bg-red-950/40 px-5 py-3 text-sm font-bold text-red-400 transition hover:bg-[#e60012] hover:text-white"
      >
        DELETE POST →
      </button>
    </form>
  );
};

export default DeletePostForm;

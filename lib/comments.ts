import { supabase } from "./supabase";

export interface Comment {
  id: string;
  lugarId: string;
  authorName: string;
  text: string;
  createdAt: string;
  parentId: string | null;
}

type Row = {
  id: string;
  lugar_id: string;
  author_name: string;
  text: string;
  created_at: string;
  parent_id: string | null;
};

function rowToComment(r: Row): Comment {
  return {
    id: r.id,
    lugarId: r.lugar_id,
    authorName: r.author_name,
    text: r.text,
    createdAt: r.created_at,
    parentId: r.parent_id,
  };
}

export async function getCommentsByLugar(lugarId: string): Promise<Comment[]> {
  const { data, error } = await supabase
    .from("comments")
    .select("id, lugar_id, author_name, text, created_at, parent_id")
    .eq("lugar_id", lugarId)
    .order("created_at", { ascending: true });

  if (error) throw error;
  return (data ?? []).map(rowToComment);
}

/** Comentarios con respuestas anidadas: raíz primero, respuestas ordenadas por fecha */
export async function getCommentsTree(
  lugarId: string
): Promise<{ comment: Comment; replies: Comment[] }[]> {
  const all = await getCommentsByLugar(lugarId);
  const roots = all.filter((c) => !c.parentId);
  const byParent = new Map<string, Comment[]>();
  for (const c of all) {
    if (c.parentId) {
      const list = byParent.get(c.parentId) ?? [];
      list.push(c);
      byParent.set(c.parentId, list);
    }
  }
  return roots.map((comment) => ({
    comment,
    replies: byParent.get(comment.id) ?? [],
  }));
}

export async function addComment(
  lugarId: string,
  text: string,
  authorName: string,
  parentId: string | null = null
): Promise<Comment> {
  const { data, error } = await supabase
    .from("comments")
    .insert({
      lugar_id: lugarId,
      author_name: (authorName.trim() || "Anónimo"),
      text: text.trim(),
      parent_id: parentId,
    })
    .select("id, lugar_id, author_name, text, created_at, parent_id")
    .single();

  if (error) throw error;
  return rowToComment(data as Row);
}

"use client";

import { useState, useEffect, useCallback } from "react";
import { MessageCircle, Send, Reply } from "lucide-react";
import { getCommentsTree, addComment as addCommentToDb, type Comment } from "@/lib/comments";

function formatTimeAgo(iso: string): string {
  const date = new Date(iso);
  const now = new Date();
  const sec = Math.floor((now.getTime() - date.getTime()) / 1000);
  if (sec < 60) return "Ahora";
  if (sec < 3600) return `Hace ${Math.floor(sec / 60)} min`;
  if (sec < 86400) return `Hace ${Math.floor(sec / 3600)} h`;
  if (sec < 2592000) return `Hace ${Math.floor(sec / 86400)} d`;
  return date.toLocaleDateString("es-CO", { day: "numeric", month: "short" });
}

interface CommentSectionProps {
  lugarId: string;
}

const AUTHOR_KEY = "quillaplan-comment-author";

export default function CommentSection({ lugarId }: CommentSectionProps) {
  const [tree, setTree] = useState<{ comment: Comment; replies: Comment[] }[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [authorName, setAuthorName] = useState("");
  const [newText, setNewText] = useState("");
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [replyAuthor, setReplyAuthor] = useState("");

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const t = await getCommentsTree(lugarId);
      setTree(t);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al cargar comentarios");
    } finally {
      setLoading(false);
    }
  }, [lugarId]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setAuthorName(localStorage.getItem(AUTHOR_KEY) ?? "");
    }
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = newText.trim();
    if (!text) return;
    const name = authorName.trim() || "Anónimo";
    if (typeof window !== "undefined") localStorage.setItem(AUTHOR_KEY, name);
    setSubmitting(true);
    try {
      await addCommentToDb(lugarId, text, name, null);
      setNewText("");
      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al publicar");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleReplySubmit(parentId: string, e: React.FormEvent) {
    e.preventDefault();
    const text = replyText.trim();
    if (!text) return;
    const name = replyAuthor.trim() || "Anónimo";
    setSubmitting(true);
    try {
      await addCommentToDb(lugarId, text, name, parentId);
      setReplyText("");
      setReplyAuthor("");
      setReplyingTo(null);
      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al responder");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="mt-8" aria-label="Reseñas y comentarios">
      <div className="flex items-center gap-2 mb-4">
        <MessageCircle className="h-5 w-5 text-[#FF6B00]" aria-hidden />
        <h2 className="text-sm font-bold uppercase tracking-wider text-amber-900/70 dark:text-stone-400">
          Reseñas y comentarios
        </h2>
      </div>

      <div className="rounded-2xl bg-amber-50/80 dark:bg-stone-900/90 border border-amber-100/80 dark:border-stone-700 p-4 space-y-4">
        {error && (
          <p className="text-sm text-red-600 dark:text-red-400" role="alert">
            {error}
          </p>
        )}
        {/* Form nuevo comentario */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <input
            type="text"
            placeholder="Tu nombre"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            className="rounded-xl border border-amber-200 dark:border-stone-600 bg-white dark:bg-stone-800 px-4 py-2.5 text-sm text-[#171717] dark:text-stone-200 placeholder:text-amber-800/50 dark:placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-[#FF6B00]/50"
            aria-label="Tu nombre"
          />
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Escribe un comentario..."
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              className="flex-1 rounded-xl border border-amber-200 dark:border-stone-600 bg-white dark:bg-stone-800 px-4 py-2.5 text-sm text-[#171717] dark:text-stone-200 placeholder:text-amber-800/50 dark:placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-[#FF6B00]/50"
              aria-label="Escribe un comentario"
            />
            <button
              type="submit"
              disabled={!newText.trim() || submitting}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF6B00] text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#e55f00] transition-colors"
              aria-label="Publicar comentario"
            >
              <Send className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </form>

        {/* Lista de comentarios con respuestas */}
        <ul className="space-y-4">
          {loading ? (
            <li className="text-sm text-amber-900/60 dark:text-stone-500 py-2">
              Cargando comentarios...
            </li>
          ) : tree.length === 0 ? (
            <li className="text-sm text-amber-900/60 dark:text-stone-500 py-2">
              Aún no hay comentarios. ¡Sé el primero!
            </li>
          ) : (
            tree.map(({ comment, replies }) => (
              <li key={comment.id} className="border-b border-amber-100/50 dark:border-stone-700/50 last:border-0 pb-4 last:pb-0">
                <div className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FF6B00]/20 text-[#FF6B00] font-bold text-sm">
                    {(comment.authorName[0] ?? "?").toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#171717] dark:text-stone-100">
                      {comment.authorName}
                    </p>
                    <p className="text-xs text-amber-900/60 dark:text-stone-500">
                      {formatTimeAgo(comment.createdAt)}
                    </p>
                    <p className="mt-1 text-sm text-[#171717] dark:text-stone-200">
                      {comment.text}
                    </p>
                    <button
                      type="button"
                      onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-amber-900/70 dark:text-stone-400 hover:text-[#FF6B00] dark:hover:text-amber-400 transition-colors"
                    >
                      <Reply className="h-3.5 w-3.5" aria-hidden />
                      Responder
                      {replies.length > 0 && (
                        <span className="text-amber-900/50 dark:text-stone-500">
                          · {replies.length} {replies.length === 1 ? "respuesta" : "respuestas"}
                        </span>
                      )}
                    </button>

                    {/* Form responder (inline) */}
                    {replyingTo === comment.id && (
                      <form
                        onSubmit={(e) => handleReplySubmit(comment.id, e)}
                        className="mt-3 flex flex-col gap-2 pl-0"
                      >
                        <input
                          type="text"
                          placeholder="Tu nombre"
                          value={replyAuthor}
                          onChange={(e) => setReplyAuthor(e.target.value)}
                          className="rounded-lg border border-amber-200 dark:border-stone-600 bg-white dark:bg-stone-800 px-3 py-2 text-xs placeholder:text-amber-800/50 dark:placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-[#FF6B00]/50"
                        />
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Escribe una respuesta..."
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            className="flex-1 rounded-lg border border-amber-200 dark:border-stone-600 bg-white dark:bg-stone-800 px-3 py-2 text-sm placeholder:text-amber-800/50 dark:placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-[#FF6B00]/50"
                          />
                          <button
                            type="submit"
                            disabled={!replyText.trim() || submitting}
                            className="shrink-0 rounded-lg bg-[#FF6B00] text-white px-3 py-2 text-xs font-semibold disabled:opacity-50 hover:bg-[#e55f00]"
                          >
                            Enviar
                          </button>
                        </div>
                      </form>
                    )}

                    {/* Respuestas (indentadas tipo Instagram) */}
                    {replies.length > 0 && (
                      <ul className="mt-3 ml-4 sm:ml-6 space-y-3 border-l-2 border-amber-200/60 dark:border-stone-600 pl-3">
                        {replies.map((reply) => (
                          <li key={reply.id} className="flex gap-2">
                            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-200/60 dark:bg-stone-600 text-amber-900 dark:text-stone-200 font-bold text-xs">
                              {(reply.authorName[0] ?? "?").toUpperCase()}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-semibold text-[#171717] dark:text-stone-100">
                                {reply.authorName}
                              </p>
                              <p className="text-[10px] text-amber-900/50 dark:text-stone-500">
                                {formatTimeAgo(reply.createdAt)}
                              </p>
                              <p className="text-sm text-[#171717] dark:text-stone-200">
                                {reply.text}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </section>
  );
}

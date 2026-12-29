type LeadNotice = {
  kind: "quote" | "mover";
  id: string;
  summary: string;
};

export async function notifyLead(notice: LeadNotice): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  const to = process.env.LEAD_NOTIFY_EMAIL?.trim() ?? "";
  const from = process.env.LEAD_NOTIFY_FROM?.trim() || "NaqlSouq <beth.t@example.com>";
  if (!apiKey || !to) return;

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${apiKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: notice.kind === "quote" ? `طلب نقل جديد ${notice.id}` : `طلب انضمام شركة ${notice.id}`,
        text: notice.summary,
      }),
    });
  } catch {
    // Notifications are optional. A failed email must not fail the saved request.
  }
}

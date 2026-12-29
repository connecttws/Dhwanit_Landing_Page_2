"use client";

import { useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function ApplicationRedirectView() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const query = searchParams.toString();
    router.replace(query ? `/thank-you?${query}` : "/thank-you");
  }, [router, searchParams]);

  return (
    <main className="w-full h-[100dvh] flex items-center justify-center bg-[#f8fafc] text-slate-600 text-sm font-medium">
      Redirecting to confirmation...
    </main>
  );
}

export default function ApplicationPage() {
  return (
    <Suspense
      fallback={
        <main className="w-full h-[100dvh] flex items-center justify-center bg-[#f8fafc] text-slate-600 text-sm font-medium">
          Redirecting...
        </main>
      }
    >
      <ApplicationRedirectView />
    </Suspense>
  );
}

/*
TWS FORM SYSTEM EMBED (commented out for future use — restore this implementation and remove the redirect above when re-enabling Step 2 Form System):

"use client";

import { useEffect, useMemo, useRef, useState, Suspense, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const APPLICATION_FORM_URL =
  process.env.NEXT_PUBLIC_APPLICATION_FORM_URL ||
  "https://dev-twsformsystem.vercel.app/f/holistic-health-optimization-90d758/health-transformation-application-form-questions-only-2";

interface LeadContext {
  leadId: string;
  name: string;
  email: string;
  phone: string;
}

function readContextFromSessionStorage(): Partial<LeadContext> {
  if (typeof window === "undefined") return {};

  let leadId = "";
  let name = "";
  let email = "";
  let phone = "";

  try {
    const rawConsultation = sessionStorage.getItem("dhwanit_consultation");
    if (rawConsultation) {
      const parsed = JSON.parse(rawConsultation);
      leadId = parsed?.leadId ? String(parsed.leadId) : leadId;
      name = parsed?.name ? String(parsed.name) : name;
      email = parsed?.email ? String(parsed.email) : email;
      phone = parsed?.phone ? String(parsed.phone) : phone;
    }
  } catch (_) {}

  try {
    const rawCrmCtx = sessionStorage.getItem("tws_crm_lead_context");
    if (rawCrmCtx) {
      const parsed = JSON.parse(rawCrmCtx);
      if (!leadId && parsed?.leadId) leadId = String(parsed.leadId);
      if (!name && parsed?.name) name = String(parsed.name);
      if (!email && parsed?.email) email = String(parsed.email);
      if (!phone && parsed?.phone) phone = String(parsed.phone);
    }
  } catch (_) {}

  return { leadId, name, email, phone };
}

function ApplicationFormView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const paramLeadId = searchParams.get("lead_id") || searchParams.get("leadId") || "";
  const paramName = searchParams.get("name") || "";
  const paramEmail = searchParams.get("email") || "";
  const paramPhone = searchParams.get("phone") || "";

  const [sessionFallback, setSessionFallback] = useState<Partial<LeadContext>>({});

  useEffect(() => {
    setSessionFallback(readContextFromSessionStorage());

    const handleLeadCaptured = (event: Event) => {
      const detail = (event as CustomEvent)?.detail;
      if (!detail) return;
      setSessionFallback((prev) => ({
        leadId: detail.leadId ? String(detail.leadId) : prev.leadId,
        name: detail.name ? String(detail.name) : prev.name,
        email: detail.email ? String(detail.email) : prev.email,
        phone: detail.phone ? String(detail.phone) : prev.phone,
      }));
    };

    window.addEventListener("tws:lead-captured", handleLeadCaptured);
    return () => window.removeEventListener("tws:lead-captured", handleLeadCaptured);
  }, []);

  const context: LeadContext = useMemo(
    () => ({
      leadId: (paramLeadId || sessionFallback.leadId || "").trim(),
      name: (paramName || sessionFallback.name || "").trim(),
      email: (paramEmail || sessionFallback.email || "").trim(),
      phone: (paramPhone || sessionFallback.phone || "").trim(),
    }),
    [paramLeadId, paramName, paramEmail, paramPhone, sessionFallback]
  );

  const iframeSrc = useMemo(() => {
    try {
      const baseOrigin =
        typeof window !== "undefined" ? window.location.origin : "http://localhost:3005";
      const url = new URL(APPLICATION_FORM_URL, baseOrigin);
      if (context.leadId) url.searchParams.set("lead_id", context.leadId);
      if (context.name) url.searchParams.set("name", context.name);
      if (context.email) url.searchParams.set("email", context.email);
      if (context.phone) url.searchParams.set("phone", context.phone);
      return url.toString();
    } catch (_) {
      return APPLICATION_FORM_URL;
    }
  }, [context]);

  const postContextToIframe = useCallback(() => {
    try {
      iframeRef.current?.contentWindow?.postMessage(
        {
          type: "TWS_FORM_CONTEXT",
          leadId: context.leadId || null,
          name: context.name || null,
          email: context.email || null,
          phone: context.phone || null,
        },
        "*"
      );
    } catch (_) {}
  }, [context]);

  useEffect(() => {
    postContextToIframe();
  }, [postContextToIframe]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (!event?.data || event.data.type !== "TWS_FORM_SUBMITTED") {
        return;
      }

      if (event.data.redirectUrl) {
        return;
      }

      const nextParams = new URLSearchParams();
      if (context.leadId) nextParams.set("lead_id", context.leadId);
      if (context.name) nextParams.set("name", context.name);
      if (context.email) nextParams.set("email", context.email);
      if (context.phone) nextParams.set("phone", context.phone);

      const query = nextParams.toString();
      const target = query ? `/thank-you?${query}` : "/thank-you";

      setTimeout(() => {
        router.push(target);
      }, 600);
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [router, context]);

  return (
    <main className="w-full h-[100dvh] overflow-hidden bg-[#F0FDF4]">
      <iframe
        ref={iframeRef}
        src={iframeSrc}
        onLoad={postContextToIframe}
        data-tws-forward-lead="true"
        title="Health Transformation Application Form"
        width="100%"
        height="100%"
        frameBorder="0"
        style={{ border: 0 }}
        className="w-full h-full block border-0"
        allow="clipboard-write"
      />
    </main>
  );
}

export default function ApplicationPage() {
  return (
    <Suspense
      fallback={
        <main className="w-full h-[100dvh] flex items-center justify-center bg-[#F0FDF4] text-slate-600 text-sm font-medium">
          Loading Health Transformation Application...
        </main>
      }
    >
      <ApplicationFormView />
    </Suspense>
  );
}
*/

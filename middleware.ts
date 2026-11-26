import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // تحديث الجلسة (refresh token)
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;

  // حماية مسارات المدير
  if (pathname.startsWith("/manager") && !pathname.startsWith("/manager/login")) {
    if (!user) {
      const url = request.nextUrl.clone();
      url.pathname = "/manager/login";
      return NextResponse.redirect(url);
    }

    // التحقق من دور المدير
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (profile?.role !== "admin") {
      // إذا كان المستخدم مسجلاً لكن ليس مديراً، أخرجه
      const url = request.nextUrl.clone();
      url.pathname = "/manager/login";
      return NextResponse.redirect(url);
    }
  }

  // إذا كان المستخدم مسجلاً بالفعل وذهب إلى صفحة تسجيل الدخول، وجهه للوحة التحكم
  if (pathname === "/manager/login" && user) {
    const url = request.nextUrl.clone();
    url.pathname = "/manager/dashboard";
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}

export const config = {
  matcher: ["/manager/:path*"],
};
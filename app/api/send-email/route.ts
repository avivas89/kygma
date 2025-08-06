import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const formData = await request.json();
  try {
    // Llama al archivo PHP usando fetch
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/send_email.php`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });
    const result = await res.json();
    if (result.success) {
      return NextResponse.json({ success: true });
    } else {
      return NextResponse.json({ success: false, error: result.error || "No se pudo enviar el mensaje" }, { status: 500 });
    }
  } catch (error) {
    console.error("❌ Error al enviar correo:", error);
    return NextResponse.json({ success: false, error: "Error de servidor" }, { status: 500 });
  }
}

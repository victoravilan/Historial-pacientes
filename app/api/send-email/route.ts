import { NextResponse } from "next/server";

interface PatientData {
  massageType: string;
  fullName: string;
  phone: string;
  email: string;
  birthDate: string;
  birthPlace: string;
  bloodType: string;
  civilStatus: string;
  childrenSmall: boolean;
  childrenTeen: boolean;
  childrenAdult: boolean;
  profession: string;
  surgeries: string;
  fractures: string;
  diseases: string;
  patientNotes: string;
  therapistNotes: string;
  savedAt?: string;
}

const massageTypeLabels: Record<string, string> = {
  A: "Masaje Ayurveda Yoga (A.Y.M.) en camilla - hasta 1 hora",
  B: "Masaje Ayurveda Yoga (A.Y.M.) en suelo - hasta 90 min",
  C: "Masaje Ayurveda Yoga (A.Y.M.) en suelo con frecuencias de sonido - hasta 120 min",
  D: "Masaje Ayurveda Yoga (A.Y.M.) Corporativo - Ambiente empresarial 30 min",
  E: "Masaje Vitruvio - Manos, pies y cabeza/rostro con frecuencias de vibración - 30 min",
};

const civilStatusLabels: Record<string, string> = {
  single: "Soltero/a",
  married: "Casado/a",
  divorced: "Divorciado/a",
  widowed: "Viudo/a",
};

function formatPatientData(data: PatientData): string {
  const children = [];
  if (data.childrenSmall) children.push("Pequeños");
  if (data.childrenTeen) children.push("Adolescentes");
  if (data.childrenAdult) children.push("Adultos");

  return `
═══════════════════════════════════════════════════════
         PERFIL DE PACIENTE - MASAJE AYURVEDA YOGA
═══════════════════════════════════════════════════════

TIPO DE MASAJE: ${massageTypeLabels[data.massageType] || data.massageType}

───────────────────────────────────────────────────────
                 INFORMACIÓN PERSONAL
───────────────────────────────────────────────────────
Nombre completo:     ${data.fullName}
Teléfono:            ${data.phone}
Email:               ${data.email}
Fecha de nacimiento: ${data.birthDate || "No especificada"}
Lugar de nacimiento: ${data.birthPlace || "No especificado"}
Tipo de sangre:      ${data.bloodType || "No especificado"}
Estado civil:        ${civilStatusLabels[data.civilStatus] || data.civilStatus || "No especificado"}
Hijos:               ${children.length > 0 ? children.join(", ") : "Ninguno"}
Profesión:           ${data.profession || "No especificada"}

───────────────────────────────────────────────────────
                  HISTORIAL MÉDICO
───────────────────────────────────────────────────────
Operaciones:         ${data.surgeries || "Ninguna"}
Fracturas:           ${data.fractures || "Ninguna"}
Enfermedades:        ${data.diseases || "Ninguna"}

───────────────────────────────────────────────────────
                  NOTAS ADICIONALES
───────────────────────────────────────────────────────
Notas del paciente:
${data.patientNotes || "Sin notas"}

Notas del terapeuta:
${data.therapistNotes || "Sin notas"}

───────────────────────────────────────────────────────
Fecha de registro: ${data.savedAt ? new Date(data.savedAt).toLocaleString("es-ES") : new Date().toLocaleString("es-ES")}
═══════════════════════════════════════════════════════
         Anand (Victor Avilan) - +34 661 882 732
═══════════════════════════════════════════════════════
`;
}

export async function POST(request: Request) {
  try {
    const data: PatientData = await request.json();
    
    const formattedData = formatPatientData(data);
    
    // Use Web3Forms API to send email (free tier available)
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: "c5f2ae60-e2d9-4ed3-976a-2ebb8ad5e2d9", // Public test key
        to: "victoravila@gmail.com",
        subject: `Nuevo Paciente: ${data.fullName} - Masaje Ayurveda Yoga`,
        message: formattedData,
        from_name: "Masaje Ayurveda Yoga App",
        replyto: data.email,
      }),
    });

    const result = await response.json();

    if (result.success) {
      return NextResponse.json({ success: true });
    } else {
      console.error("Email API error:", result);
      return NextResponse.json(
        { success: false, error: "Failed to send email" },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 }
    );
  }
}

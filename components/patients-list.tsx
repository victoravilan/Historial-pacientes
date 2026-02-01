"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "@/lib/language-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Users, Trash2, FileText, X } from "lucide-react";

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
  savedAt: string;
}

const massageTypeLabels: Record<string, string> = {
  A: "A.Y.M. en camilla",
  B: "A.Y.M. en suelo",
  C: "A.Y.M. con frecuencias",
  D: "A.Y.M. Corporativo",
  E: "Masaje Vitruvio",
};

export function PatientsList() {
  const { t } = useLanguage();
  const [patients, setPatients] = useState<PatientData[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<PatientData | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const loadPatients = () => {
      const saved = localStorage.getItem("patientProfiles");
      if (saved) {
        try {
          setPatients(JSON.parse(saved));
        } catch {
          setPatients([]);
        }
      }
    };

    loadPatients();
    
    // Listen for storage changes
    window.addEventListener("storage", loadPatients);
    return () => window.removeEventListener("storage", loadPatients);
  }, []);

  const handleDelete = (index: number) => {
    const updated = patients.filter((_, i) => i !== index);
    setPatients(updated);
    localStorage.setItem("patientProfiles", JSON.stringify(updated));
  };

  const downloadAsText = (patient: PatientData) => {
    const children = [];
    if (patient.childrenSmall) children.push("Pequeños");
    if (patient.childrenTeen) children.push("Adolescentes");
    if (patient.childrenAdult) children.push("Adultos");

    const content = `
PERFIL DE PACIENTE - MASAJE AYURVEDA YOGA
==========================================

TIPO DE MASAJE: ${massageTypeLabels[patient.massageType] || patient.massageType}

INFORMACIÓN PERSONAL
--------------------
Nombre: ${patient.fullName}
Teléfono: ${patient.phone}
Email: ${patient.email}
Fecha de nacimiento: ${patient.birthDate || "No especificada"}
Lugar de nacimiento: ${patient.birthPlace || "No especificado"}
Tipo de sangre: ${patient.bloodType || "No especificado"}
Estado civil: ${patient.civilStatus || "No especificado"}
Hijos: ${children.length > 0 ? children.join(", ") : "Ninguno"}
Profesión: ${patient.profession || "No especificada"}

HISTORIAL MÉDICO
----------------
Operaciones: ${patient.surgeries || "Ninguna"}
Fracturas: ${patient.fractures || "Ninguna"}
Enfermedades: ${patient.diseases || "Ninguna"}

NOTAS ADICIONALES
-----------------
Notas del paciente: ${patient.patientNotes || "Sin notas"}
Notas del terapeuta: ${patient.therapistNotes || "Sin notas"}

Guardado: ${new Date(patient.savedAt).toLocaleString("es-ES")}
==========================================
Anand (Victor Avilan) - +34 661 882 732
    `.trim();

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${patient.fullName.replace(/\s+/g, "_")}_perfil.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button 
          variant="outline" 
          className="gap-2 bg-primary-foreground/90 border-primary-foreground/30 text-primary hover:bg-primary-foreground hover:border-primary-foreground/50 shadow-md transition-all duration-300"
        >
          <Users className="h-4 w-4" />
          {t("patients")}
          {patients.length > 0 && (
            <span className="ml-1 rounded-full bg-gradient-to-r from-secondary to-secondary/80 px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground shadow-sm">
              {patients.length}
            </span>
          )}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] border-0 shadow-2xl bg-gradient-to-br from-card via-card to-primary/5">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-foreground">
            <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-md">
              <Users className="h-5 w-5" />
            </div>
            {t("patientsList")}
          </DialogTitle>
        </DialogHeader>

        {selectedPatient ? (
          <div className="space-y-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedPatient(null)}
              className="gap-2"
            >
              <X className="h-4 w-4" />
              {t("back")}
            </Button>
            <ScrollArea className="h-[50vh] pr-4">
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg">{selectedPatient.fullName}</h3>
                  <p className="text-sm text-muted-foreground">
                    {massageTypeLabels[selectedPatient.massageType]}
                  </p>
                </div>
                <div className="grid gap-2 text-sm">
                  <p><span className="font-medium">Tel:</span> {selectedPatient.phone}</p>
                  <p><span className="font-medium">Email:</span> {selectedPatient.email}</p>
                  <p><span className="font-medium">Nacimiento:</span> {selectedPatient.birthDate} - {selectedPatient.birthPlace}</p>
                  <p><span className="font-medium">Sangre:</span> {selectedPatient.bloodType}</p>
                  <p><span className="font-medium">Profesión:</span> {selectedPatient.profession}</p>
                </div>
                {(selectedPatient.surgeries || selectedPatient.fractures || selectedPatient.diseases) && (
                  <div className="space-y-2 pt-2 border-t">
                    <h4 className="font-medium">Historial Médico</h4>
                    {selectedPatient.surgeries && <p className="text-sm"><span className="font-medium">Operaciones:</span> {selectedPatient.surgeries}</p>}
                    {selectedPatient.fractures && <p className="text-sm"><span className="font-medium">Fracturas:</span> {selectedPatient.fractures}</p>}
                    {selectedPatient.diseases && <p className="text-sm"><span className="font-medium">Enfermedades:</span> {selectedPatient.diseases}</p>}
                  </div>
                )}
                {(selectedPatient.patientNotes || selectedPatient.therapistNotes) && (
                  <div className="space-y-2 pt-2 border-t">
                    <h4 className="font-medium">Notas</h4>
                    {selectedPatient.patientNotes && <p className="text-sm">{selectedPatient.patientNotes}</p>}
                    {selectedPatient.therapistNotes && <p className="text-sm text-muted-foreground">{selectedPatient.therapistNotes}</p>}
                  </div>
                )}
              </div>
            </ScrollArea>
            <Button 
              onClick={() => downloadAsText(selectedPatient)} 
              className="w-full gap-2 h-11 font-semibold shadow-lg bg-gradient-to-r from-primary via-primary to-primary/90 hover:from-primary/90 hover:to-primary transition-all duration-300"
            >
              <FileText className="h-4 w-4" />
              Descargar como texto
            </Button>
          </div>
        ) : (
          <ScrollArea className="h-[50vh] pr-4">
            {patients.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Users className="h-12 w-12 text-muted-foreground/50 mb-4" />
                <p className="text-muted-foreground">{t("noPatients")}</p>
              </div>
            ) : (
              <div className="space-y-3">
                {patients.map((patient, index) => (
                  <Card
                    key={`${patient.fullName}-${patient.savedAt}`}
                    className="cursor-pointer border-0 shadow-md bg-gradient-to-br from-card to-secondary/5 hover:shadow-lg hover:from-card hover:to-secondary/10 transition-all duration-300"
                  >
                    <CardHeader className="pb-2 pt-3 px-4">
                      <div className="flex items-start justify-between">
                        <div 
                          className="flex-1"
                          onClick={() => setSelectedPatient(patient)}
                        >
                          <CardTitle className="text-base">{patient.fullName}</CardTitle>
                          <p className="text-xs text-muted-foreground mt-1">
                            {massageTypeLabels[patient.massageType]}
                          </p>
                        </div>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={(e) => {
                              e.stopPropagation();
                              downloadAsText(patient);
                            }}
                          >
                            <FileText className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(index);
                            }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pb-3 pt-0 px-4" onClick={() => setSelectedPatient(patient)}>
                      <div className="flex gap-4 text-xs text-muted-foreground">
                        <span>{patient.phone}</span>
                        <span>{patient.email}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {t("savedAt")}: {new Date(patient.savedAt).toLocaleDateString("es-ES")}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </ScrollArea>
        )}
      </DialogContent>
    </Dialog>
  );
}

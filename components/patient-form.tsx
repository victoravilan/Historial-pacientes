"use client";

import React from "react"

import { useState } from "react";
import { useLanguage } from "@/lib/language-context";
import { bloodTypes, massageTypes } from "@/lib/translations";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { User, Heart, FileText, Phone, CheckCircle2, Mail, Loader2 } from "lucide-react";

interface FormData {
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
}

const initialFormData: FormData = {
  massageType: "",
  fullName: "",
  phone: "",
  email: "",
  birthDate: "",
  birthPlace: "",
  bloodType: "",
  civilStatus: "",
  childrenSmall: false,
  childrenTeen: false,
  childrenAdult: false,
  profession: "",
  surgeries: "",
  fractures: "",
  diseases: "",
  patientNotes: "",
  therapistNotes: "",
};

export function PatientForm() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [emailStatus, setEmailStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (name: string, checked: boolean) => {
    setFormData((prev) => ({ ...prev, [name]: checked }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setEmailStatus("sending");

    const savedAt = new Date().toISOString();
    const patientData = { ...formData, savedAt };

    // Save to localStorage
    const savedProfiles = JSON.parse(localStorage.getItem("patientProfiles") || "[]");
    savedProfiles.push(patientData);
    localStorage.setItem("patientProfiles", JSON.stringify(savedProfiles));

    // Send email to victoravila@gmail.com
    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patientData),
      });

      if (response.ok) {
        setEmailStatus("sent");
      } else {
        setEmailStatus("error");
      }
    } catch {
      setEmailStatus("error");
    }

    setIsSending(false);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setEmailStatus("idle");
    }, 4000);
  };

  const handleAddToContacts = () => {
    const vCard = `BEGIN:VCARD
VERSION:3.0
FN:${formData.fullName}
TEL:${formData.phone}
EMAIL:${formData.email}
BDAY:${formData.birthDate}
NOTE:Lugar de nacimiento: ${formData.birthPlace}
END:VCARD`;

    const blob = new Blob([vCard], { type: "text/vcard" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${formData.fullName.replace(/\s+/g, "_")}.vcf`;
    link.click();
    URL.revokeObjectURL(url);

    // Also create WhatsApp link for +34 661882732
    const whatsappMessage = encodeURIComponent(
      `Nuevo paciente:\nNombre: ${formData.fullName}\nTeléfono: ${formData.phone}\nEmail: ${formData.email}\nFecha de nacimiento: ${formData.birthDate}\nLugar de nacimiento: ${formData.birthPlace}`
    );
    window.open(`https://wa.me/34661882732?text=${whatsappMessage}`, "_blank");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {showSuccess && (
        <Alert className="bg-gradient-to-r from-primary/15 via-primary/10 to-secondary/10 border-primary/30 shadow-lg">
          <CheckCircle2 className="h-5 w-5 text-primary" />
          <AlertDescription className="text-foreground font-medium">
            {t("formSaved")}
            {emailStatus === "sent" && (
              <span className="ml-2 text-sm text-primary">({t("emailSent")})</span>
            )}
            {emailStatus === "error" && (
              <span className="ml-2 text-sm text-destructive">({t("emailError")})</span>
            )}
          </AlertDescription>
        </Alert>
      )}

      {/* Massage Type Selection */}
      <Card className="overflow-hidden border-0 shadow-xl bg-gradient-to-br from-card via-card to-primary/5">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg flex items-center gap-3 text-foreground">
            <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-md">
              <Heart className="h-5 w-5" />
            </div>
            {t("selectMassageType")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Select
            value={formData.massageType}
            onValueChange={(value) => handleSelectChange("massageType", value)}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder={t("selectMassageType")} />
            </SelectTrigger>
            <SelectContent>
              {massageTypes.map((type) => (
                <SelectItem key={type.id} value={type.id}>
                  <span className="font-medium">{type.id}.</span> {t(type.key)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Personal Information */}
      <Card className="overflow-hidden border-0 shadow-xl bg-gradient-to-br from-card via-card to-secondary/5">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg flex items-center gap-3 text-foreground">
            <div className="p-2 rounded-xl bg-gradient-to-br from-secondary to-secondary/80 text-secondary-foreground shadow-md">
              <User className="h-5 w-5" />
            </div>
            {t("personalInfo")}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="fullName">{t("fullName")}</Label>
              <Input
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">{t("phone")}</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">{t("email")}</Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="birthDate">{t("birthDate")}</Label>
              <Input
                id="birthDate"
                name="birthDate"
                type="date"
                value={formData.birthDate}
                onChange={handleInputChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="birthPlace">{t("birthPlace")}</Label>
              <Input
                id="birthPlace"
                name="birthPlace"
                value={formData.birthPlace}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>{t("bloodType")}</Label>
              <Select
                value={formData.bloodType}
                onValueChange={(value) => handleSelectChange("bloodType", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder={t("selectBloodType")} />
                </SelectTrigger>
                <SelectContent>
                  {bloodTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>{t("civilStatus")}</Label>
              <Select
                value={formData.civilStatus}
                onValueChange={(value) => handleSelectChange("civilStatus", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder={t("selectCivilStatus")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="single">{t("single")}</SelectItem>
                  <SelectItem value="married">{t("married")}</SelectItem>
                  <SelectItem value="divorced">{t("divorced")}</SelectItem>
                  <SelectItem value="widowed">{t("widowed")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-3">
            <Label>{t("children")}</Label>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <Checkbox
                  id="childrenSmall"
                  checked={formData.childrenSmall}
                  onCheckedChange={(checked) =>
                    handleCheckboxChange("childrenSmall", checked as boolean)
                  }
                />
                <Label htmlFor="childrenSmall" className="font-normal cursor-pointer">
                  {t("childrenSmall")}
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox
                  id="childrenTeen"
                  checked={formData.childrenTeen}
                  onCheckedChange={(checked) =>
                    handleCheckboxChange("childrenTeen", checked as boolean)
                  }
                />
                <Label htmlFor="childrenTeen" className="font-normal cursor-pointer">
                  {t("childrenTeen")}
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox
                  id="childrenAdult"
                  checked={formData.childrenAdult}
                  onCheckedChange={(checked) =>
                    handleCheckboxChange("childrenAdult", checked as boolean)
                  }
                />
                <Label htmlFor="childrenAdult" className="font-normal cursor-pointer">
                  {t("childrenAdult")}
                </Label>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="profession">{t("profession")}</Label>
            <Input
              id="profession"
              name="profession"
              value={formData.profession}
              onChange={handleInputChange}
            />
          </div>
        </CardContent>
      </Card>

      {/* Medical History */}
      <Card className="overflow-hidden border-0 shadow-xl bg-gradient-to-br from-card via-card to-primary/5">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg flex items-center gap-3 text-foreground">
            <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-md">
              <Heart className="h-5 w-5" />
            </div>
            {t("medicalHistory")}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="surgeries">{t("surgeries")}</Label>
            <Textarea
              id="surgeries"
              name="surgeries"
              value={formData.surgeries}
              onChange={handleInputChange}
              rows={2}
              placeholder={t("none")}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="fractures">{t("fractures")}</Label>
            <Textarea
              id="fractures"
              name="fractures"
              value={formData.fractures}
              onChange={handleInputChange}
              rows={2}
              placeholder={t("none")}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="diseases">{t("diseases")}</Label>
            <Textarea
              id="diseases"
              name="diseases"
              value={formData.diseases}
              onChange={handleInputChange}
              rows={2}
              placeholder={t("none")}
            />
          </div>
        </CardContent>
      </Card>

      {/* Additional Notes */}
      <Card className="overflow-hidden border-0 shadow-xl bg-gradient-to-br from-card via-card to-secondary/5">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg flex items-center gap-3 text-foreground">
            <div className="p-2 rounded-xl bg-gradient-to-br from-secondary to-secondary/80 text-secondary-foreground shadow-md">
              <FileText className="h-5 w-5" />
            </div>
            {t("additionalNotes")}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="patientNotes">{t("patientNotes")}</Label>
            <Textarea
              id="patientNotes"
              name="patientNotes"
              value={formData.patientNotes}
              onChange={handleInputChange}
              rows={3}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="therapistNotes">{t("therapistNotes")}</Label>
            <Textarea
              id="therapistNotes"
              name="therapistNotes"
              value={formData.therapistNotes}
              onChange={handleInputChange}
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <Button 
          type="submit" 
          className="flex-1 gap-2 h-12 text-base font-semibold shadow-lg bg-gradient-to-r from-primary via-primary to-primary/90 hover:from-primary/90 hover:to-primary transition-all duration-300" 
          disabled={isSending}
        >
          {isSending ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              {t("sendingEmail")}
            </>
          ) : (
            <>
              <Mail className="h-5 w-5" />
              {t("submit")}
            </>
          )}
        </Button>
        <Button
          type="button"
          variant="outline"
          className="flex-1 gap-2 h-12 text-base font-semibold bg-transparent border-2 border-secondary/50 text-secondary hover:bg-secondary/10 hover:border-secondary transition-all duration-300"
          onClick={handleAddToContacts}
          disabled={!formData.fullName || !formData.phone}
        >
          <Phone className="h-5 w-5" />
          {t("addToContacts")}
        </Button>
      </div>
    </form>
  );
}

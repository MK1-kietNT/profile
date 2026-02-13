"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Header from "@/components/Header";
import ProfileSection from "@/components/ProfileSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import EditButton from "@/components/EditButton";
import PasswordModal from "@/components/PasswordModal";
import Footer from "@/components/Footer";
import { ProfileData } from "@/lib/types";
import { getProfileFromStorage } from "@/lib/profile";
import { setAuthToken } from "@/lib/auth";

export default function HomePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  useEffect(() => {
    setProfile(getProfileFromStorage());
  }, []);

  const handleAuthSuccess = () => {
    setAuthToken();
    setShowPasswordModal(false);
    router.push("/edit");
  };

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
          <span className="text-slate-400">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <main className="relative">
        <Header
          avatar={profile.avatar}
          name={profile.name}
          role={profile.role}
        />
        <ProfileSection about={profile.about} />
        <SkillsSection skills={profile.skills} />
        <ProjectsSection projects={profile.projects} />
        <ContactSection contact={profile.contact} />
      </main>

      <Footer />

      <EditButton onClick={() => setShowPasswordModal(true)} />

      <PasswordModal
        isOpen={showPasswordModal}
        onClose={() => setShowPasswordModal(false)}
        onSuccess={handleAuthSuccess}
      />
    </>
  );
}

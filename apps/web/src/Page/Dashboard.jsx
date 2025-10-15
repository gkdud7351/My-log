import { entity } from "@/entities/entity";
import { useQuery } from "@tanstack/react-query";
import { createPageUrl } from "@/utils";
import { BookOpen, Wallet, FolderGit2, GraduationCap, Calendar, Sparkles } from "lucide-react";
import { format } from "date-fns";
import { ko } from "date-fns/locale";
import { motion } from "framer-motion";

import StatsCard from "../components/dashboard/StatsCard";
import RecentActivity from "../components/dashboard/RecentActivity";

export default function Dashboard() {
  const { data: diaryEntries = [] } = useQuery({
    queryKey: ["diary"],
    queryFn: () => entity.entities.DiaryEntry.list("-date", 5),
  });

  const { data: transactions = [] } = useQuery({
    queryKey: ["transactions"],
    queryFn: () => entity.entities.Transaction.list("-date", 10),
  });

  const { data: projects = [] } = useQuery({
    queryKey: ["projects"],
    queryFn: () => entity.entities.Project.list("-created_date", 5),
  });

  const { data: studyNotes = [] } = useQuery({
    queryKey: ["studyNotes"],
    queryFn: () => entity.entities.StudyNote.list("-date", 5),
  });

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const activeProjects = projects.filter((p) => p.status === "in_progress").length;

  return (
    <div className="min-h-screen p-6 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
        >
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">안녕하세요! 👋</h1>
            <p className="text-gray-600 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {format(new Date(), "yyyy년 M월 d일 EEEE", { locale: ko })}
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            <span>오늘도 멋진 하루 되세요!</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="일기 작성"
            value={diaryEntries.length}
            icon={BookOpen}
            gradient="from-pink-500 to-rose-500"
            link={createPageUrl("Diary")}
          />
          <StatsCard
            title="이번 달 수지"
            value={`₩${(totalIncome - totalExpense).toLocaleString()}`}
            icon={Wallet}
            gradient="from-emerald-500 to-teal-500"
            link={createPageUrl("Budget")}
            subtitle={totalIncome - totalExpense >= 0 ? "흑자" : "적자"}
          />
          <StatsCard
            title="진행중인 프로젝트"
            value={activeProjects}
            icon={FolderGit2}
            gradient="from-blue-500 to-cyan-500"
            link={createPageUrl("Projects")}
          />
          <StatsCard
            title="학습 노트"
            value={studyNotes.length}
            icon={GraduationCap}
            gradient="from-amber-500 to-orange-500"
            link={createPageUrl("StudyNotes")}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <RecentActivity
            title="최근 일기"
            items={diaryEntries.slice(0, 3)}
            icon={BookOpen}
            gradient="from-pink-500 to-rose-500"
            link={createPageUrl("Diary")}
            renderItem={(entry) => (
              <div>
                <h4 className="font-medium text-gray-900">{entry.title}</h4>
                <p className="text-sm text-gray-500 mt-1">
                  {format(new Date(entry.date), "M월 d일", { locale: ko })}
                </p>
              </div>
            )}
          />

          <RecentActivity
            title="최근 프로젝트"
            items={projects.slice(0, 3)}
            icon={FolderGit2}
            gradient="from-blue-500 to-cyan-500"
            link={createPageUrl("Projects")}
            renderItem={(project) => (
              <div>
                <h4 className="font-medium text-gray-900">{project.title}</h4>
                <p className="text-sm text-gray-500 mt-1">
                  {project.status === "in_progress"
                    ? "진행중"
                    : project.status === "completed"
                      ? "완료"
                      : "계획중"}
                </p>
              </div>
            )}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <RecentActivity
            title="최근 거래"
            items={transactions.slice(0, 4)}
            icon={Wallet}
            gradient="from-emerald-500 to-teal-500"
            link={createPageUrl("Budget")}
            renderItem={(transaction) => (
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-medium text-gray-900">
                    {transaction.description || transaction.category}
                  </h4>
                  <p className="text-sm text-gray-500 mt-1">
                    {format(new Date(transaction.date), "M월 d일", { locale: ko })}
                  </p>
                </div>
                <span
                  className={`font-bold ${transaction.type === "income" ? "text-emerald-600" : "text-rose-600"}`}
                >
                  {transaction.type === "income" ? "+" : "-"}₩{transaction.amount.toLocaleString()}
                </span>
              </div>
            )}
          />

          <RecentActivity
            title="최근 학습"
            items={studyNotes.slice(0, 3)}
            icon={GraduationCap}
            gradient="from-amber-500 to-orange-500"
            link={createPageUrl("StudyNotes")}
            renderItem={(note) => (
              <div>
                <h4 className="font-medium text-gray-900">{note.title}</h4>
                <p className="text-sm text-gray-500 mt-1">
                  {note.category} • {format(new Date(note.date), "M월 d일", { locale: ko })}
                </p>
              </div>
            )}
          />
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import { MessageSquare } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { getAcademicAccessContext } from "@/lib/academic-access";

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

export const dynamic = "force-dynamic";

export default async function DiscussionsPage() {
  const user = await getCurrentUser();

  const access = user ? await getAcademicAccessContext(user.id) : null;
  const enrolledCourseIds = access ? [...access.courseIds] : [];

  const discussions = enrolledCourseIds.length > 0 ? await prisma.discussion.findMany({
    where: { courseId: { in: enrolledCourseIds } },
    include: {
      course: { include: { school: true } },
      posts: { select: { id: true, userId: true } },
    },
    orderBy: { id: "asc" },
    take: 20,
  }) : [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-medium text-parchment">Academic Forum</h1>
        <p className="text-parchment/75 mt-1">Share perspectives and learn from your cohort</p>
      </div>

      {discussions.length === 0 ? (
        <div className="bg-night-raised border border-gold/20 p-8 text-center">
          <p className="text-sm text-parchment/75">
            No discussions available yet. Enroll in a course to join its discussions.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {discussions.map((d) => {
            const myPost = user ? d.posts.find((p) => p.userId === user.id) : null;
            const schoolColor = d.course.school.color;
            const [r, g, b] = hexToRgb(schoolColor);
            const cardBg = `rgba(${r},${g},${b},0.12)`;
            const cardBorderColor = `rgba(217,181,101,0.22)`;
            const promptBg = `rgba(247,242,228,0.04)`;
            const labelColor = "#D9B565";
            const titleColor = "#F7F2E4";

            return (
              <Link key={d.id} href={`/dashboard/discussions/${d.id}`}>
                <div
                  className="overflow-hidden border hover:-translate-y-0.5 transition-all duration-200"
                  style={{ backgroundColor: cardBg, borderColor: cardBorderColor }}
                >
                  <div className="flex">
                    <div className="w-[5px] flex-shrink-0" style={{ backgroundColor: schoolColor }} />
                    <div className="flex-1 p-6">
                      <div className="flex items-start justify-between flex-wrap gap-3 mb-3">
                        <div className="min-w-0">
                          <p
                            className="text-[10px] uppercase tracking-[0.18em] font-bold mb-1.5"
                            style={{ color: labelColor }}
                          >
                            {d.course.school.name.replace("School of ", "")} · {d.course.title}
                          </p>
                          <h2
                            className="font-display text-xl font-medium leading-snug"
                            style={{ color: titleColor }}
                          >
                            {d.title}
                          </h2>
                        </div>
                        <div
                          className="flex items-center gap-1.5 text-[12px] font-medium flex-shrink-0"
                          style={{ color: labelColor }}
                        >
                          <MessageSquare size={13} strokeWidth={2} />
                          {d.posts.length} {d.posts.length !== 1 ? "posts" : "post"}
                        </div>
                      </div>

                      {/* Prompt — white inset within the tinted card */}
                      <div
                        className="px-4 py-3 mb-4 border"
                        style={{ backgroundColor: promptBg, borderColor: cardBorderColor }}
                      >
                        <p className="text-[13px] italic line-clamp-2" style={{ color: titleColor }}>
                          {d.prompt}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-3 flex-wrap">
                        {myPost ? (
                          <span
                            className="text-[12px] font-medium flex items-center gap-1.5"
                            style={{ color: labelColor }}
                          >
                            ✓ You have posted in this discussion
                          </span>
                        ) : (
                          <span className="text-[12px]" style={{ color: labelColor }}>
                            Original post{" "}
                            <span className="font-display font-medium text-[15px] text-gold">
                              +{d.wuOriginalPost}
                            </span>
                            <span className="text-[9px] font-semibold uppercase tracking-wide text-gold ml-0.5">
                              WU
                            </span>
                            {" · "}Reply{" "}
                            <span className="font-display font-medium text-[15px] text-gold">
                              +{d.wuReply}
                            </span>
                            <span className="text-[9px] font-semibold uppercase tracking-wide text-gold ml-0.5">
                              WU
                            </span>
                          </span>
                        )}
                        <span
                          className="inline-flex items-center text-[13px] font-bold px-5 py-2 flex-shrink-0"
                          style={
                            myPost
                              ? {
                                  border: `1px solid ${cardBorderColor}`,
                                  color: labelColor,
                                  backgroundColor: "rgba(255,255,255,0.55)",
                                }
                              : { backgroundColor: schoolColor, color: "#ffffff" }
                          }
                        >
                          {myPost ? "View Thread →" : "Join →"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

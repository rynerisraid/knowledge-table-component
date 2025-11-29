import { EventsOverview } from "@/components/adverse-events/events-overview"
import { EventsTrend } from "@/components/adverse-events/events-trend"
import { EventsList } from "@/components/adverse-events/events-list"
import { RootCauseAnalysis } from "@/components/adverse-events/root-cause-analysis"

export default function AdverseEventsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">不良事件管理</h2>
        <p className="text-muted-foreground">事件记录、根因分析与持续改进追踪系统</p>
      </div>

      <EventsOverview />

      <div className="grid gap-6 lg:grid-cols-2">
        <EventsTrend />
        <RootCauseAnalysis />
      </div>

      <EventsList />
    </div>
  )
}

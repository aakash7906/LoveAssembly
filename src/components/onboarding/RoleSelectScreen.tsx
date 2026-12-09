import { ArrowRight, ShieldCheck, User } from 'lucide-react'
import { FoursquareEmblem } from '@/components/brand/FoursquareEmblem'
import { Card, CardContent } from '@/components/ui/card'

interface RoleSelectScreenProps {
  onSelectRole: (role: 'user' | 'admin') => void
}

/** Role chooser displayed after onboarding so users can enter Member App or Church Admin. */
export function RoleSelectScreen({ onSelectRole }: RoleSelectScreenProps) {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-background px-5 py-8 text-foreground">
      {/* Top Brand Header */}
      <div className="mx-auto flex w-full max-w-md items-center gap-2.5">
        <FoursquareEmblem size={34} />
        <div className="leading-tight">
          <span className="block text-sm font-bold text-secondary">Love Assembly</span>
          <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Foursquare Gospel Church
          </span>
        </div>
      </div>

      {/* Center Role Selection */}
      <div className="mx-auto my-auto w-full max-w-md space-y-6 py-6">
        <div className="space-y-1.5 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-secondary">
            How would you like to continue?
          </h1>
          <p className="text-sm text-muted-foreground">
            Select an experience to explore the app.
          </p>
        </div>

        <div className="space-y-3.5">
          {/* Continue as Member / Guest */}
          <button
            type="button"
            onClick={() => onSelectRole('user')}
            className="group block w-full text-left cursor-pointer"
          >
            <Card className="transition-all duration-150 group-hover:-translate-y-0.5 group-hover:border-primary/40">
              <CardContent className="flex items-center justify-between gap-3.5 p-4 sm:p-5">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-red-soft text-primary">
                    <User className="h-6 w-6" />
                  </span>
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-base font-bold text-secondary">Continue as User</p>
                    <p className="text-xs text-muted-foreground">
                      Services, events, plan your visit, watch &amp; give
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-0.5" />
              </CardContent>
            </Card>
          </button>

          {/* Continue as Church Admin */}
          <button
            type="button"
            onClick={() => onSelectRole('admin')}
            className="group block w-full text-left cursor-pointer"
          >
            <Card className="transition-all duration-150 group-hover:-translate-y-0.5 group-hover:border-primary/40">
              <CardContent className="flex items-center justify-between gap-3.5 p-4 sm:p-5">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-navy-soft text-secondary">
                    <ShieldCheck className="h-6 w-6" />
                  </span>
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-base font-bold text-secondary">Continue as Admin</p>
                    <p className="text-xs text-muted-foreground">
                      Manage events, prayers, donations, sermons &amp; members
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-secondary transition-transform group-hover:translate-x-0.5" />
              </CardContent>
            </Card>
          </button>
        </div>
      </div>
    </div>
  )
}

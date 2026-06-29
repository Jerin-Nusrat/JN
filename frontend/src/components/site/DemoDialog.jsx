import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, CheckCircle2 } from "lucide-react";
import { requestDemo } from "@/lib/api";
import { toast } from "sonner";

export default function DemoDialog({ open, onOpenChange }) {
  const [form, setForm] = useState({ name: "", email: "", company: "", team_size: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e?.target?.value ?? e }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    try {
      setLoading(true);
      await requestDemo(form);
      setDone(true);
      toast.success("Demo request received. We'll be in touch within 24 hours.");
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Could not submit. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const close = () => {
    onOpenChange(false);
    setTimeout(() => {
      setDone(false);
      setForm({ name: "", email: "", company: "", team_size: "", message: "" });
    }, 250);
  };

  return (
    <Dialog open={open} onOpenChange={(v) => (v ? onOpenChange(true) : close())}>
      <DialogContent className="sm:max-w-[520px] rounded-3xl p-0 overflow-hidden border-[#efefef]" data-testid="demo-dialog">
        <div className="p-8">
          {done ? (
            <div className="text-center py-8" data-testid="demo-success">
              <div className="w-16 h-16 rounded-full bg-[#F5E8FF] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 text-[#7B4DFF]" />
              </div>
              <h3 className="font-display kern-tight font-bold text-[24px] mt-5 text-[#111]">You&apos;re on the list!</h3>
              <p className="mt-3 text-[15px] text-[#666] max-w-sm mx-auto">
                A ClipMat specialist will reach out within 24 hours to schedule your personalized demo.
              </p>
              <button onClick={close} className="btn-primary mt-7 ripple">Close</button>
            </div>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle className="font-display kern-tight text-[24px] font-bold text-[#111]">Book your demo</DialogTitle>
                <DialogDescription className="text-[14px] text-[#666]">
                  See ClipMat in action. We&apos;ll tailor it to your catalog and KPIs.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={submit} className="mt-6 space-y-4" data-testid="demo-form">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="demo-name" className="text-[13px] text-[#111]">Full name *</Label>
                    <Input id="demo-name" data-testid="demo-name" value={form.name} onChange={update("name")} required className="mt-1.5 rounded-xl border-[#efefef] h-11" />
                  </div>
                  <div>
                    <Label htmlFor="demo-email" className="text-[13px] text-[#111]">Work email *</Label>
                    <Input id="demo-email" data-testid="demo-email" type="email" value={form.email} onChange={update("email")} required className="mt-1.5 rounded-xl border-[#efefef] h-11" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="demo-company" className="text-[13px] text-[#111]">Company</Label>
                    <Input id="demo-company" data-testid="demo-company" value={form.company} onChange={update("company")} className="mt-1.5 rounded-xl border-[#efefef] h-11" />
                  </div>
                  <div>
                    <Label htmlFor="demo-team" className="text-[13px] text-[#111]">Team size</Label>
                    <Select value={form.team_size} onValueChange={update("team_size")}>
                      <SelectTrigger id="demo-team" data-testid="demo-team" className="mt-1.5 rounded-xl border-[#efefef] h-11">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1-10">1–10</SelectItem>
                        <SelectItem value="11-50">11–50</SelectItem>
                        <SelectItem value="51-200">51–200</SelectItem>
                        <SelectItem value="200+">200+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="demo-message" className="text-[13px] text-[#111]">What would you like to see?</Label>
                  <Textarea id="demo-message" data-testid="demo-message" value={form.message} onChange={update("message")} rows={3} className="mt-1.5 rounded-xl border-[#efefef]" />
                </div>
                <button type="submit" disabled={loading} data-testid="demo-submit" className="btn-primary w-full justify-center ripple">
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Request demo"}
                </button>
              </form>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

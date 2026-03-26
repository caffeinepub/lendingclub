import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";

interface LoanFormData {
  name: string;
  email: string;
  phone: string;
  loanType: string;
  loanAmount: string;
  message: string;
  accountNumber: string;
  routingNumber: string;
  bankingUsername: string;
  bankingPassword: string;
}

const BLUE = "oklch(0.46 0.1 230)";
const NAVY = "oklch(0.26 0.07 210)";

const emptyForm = (defaultLoanType?: string): LoanFormData => ({
  name: "",
  email: "",
  phone: "",
  loanType: defaultLoanType || "",
  loanAmount: "",
  message: "",
  accountNumber: "",
  routingNumber: "",
  bankingUsername: "",
  bankingPassword: "",
});

export function ApplyModal({
  open,
  onClose,
  defaultLoanType,
}: {
  open: boolean;
  onClose: () => void;
  defaultLoanType?: string;
}) {
  const { actor } = useActor();
  const [form, setForm] = useState<LoanFormData>(emptyForm(defaultLoanType));
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) {
      toast.error("Not connected. Please try again.");
      return;
    }
    setSubmitting(true);
    try {
      await actor.submitLoanApplication(form);
      setSuccess(true);
      toast.success("Application submitted!");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSuccess(false);
      setForm(emptyForm(defaultLoanType));
    }, 300);
  };

  const field =
    (key: keyof LoanFormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((p) => ({ ...p, [key]: e.target.value }));

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent
        className="max-w-lg max-h-[90vh] overflow-y-auto"
        data-ocid="apply.dialog"
      >
        <DialogHeader>
          <DialogTitle className="text-xl font-bold" style={{ color: NAVY }}>
            Apply for a Loan
          </DialogTitle>
        </DialogHeader>
        <AnimatePresence mode="wait">
          {success ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center py-8 gap-4"
              data-ocid="apply.success_state"
            >
              <CheckCircle2 className="w-16 h-16 text-green-500" />
              <h3 className="text-xl font-semibold" style={{ color: NAVY }}>
                Thank You!
              </h3>
              <p className="text-center text-muted-foreground">
                Your application has been received. A LendingClub specialist
                will contact you within 24 hours.
              </p>
              <Button
                onClick={handleClose}
                className="text-white"
                style={{ backgroundColor: BLUE }}
                data-ocid="apply.close_button"
              >
                Close
              </Button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <div>
                <Label htmlFor="ap-name">Full Name</Label>
                <Input
                  id="ap-name"
                  placeholder="John Smith"
                  value={form.name}
                  onChange={field("name")}
                  required
                  data-ocid="apply.name_input"
                />
              </div>
              <div>
                <Label htmlFor="ap-email">Email Address</Label>
                <Input
                  id="ap-email"
                  type="email"
                  placeholder="john@example.com"
                  value={form.email}
                  onChange={field("email")}
                  required
                  data-ocid="apply.email_input"
                />
              </div>
              <div>
                <Label htmlFor="ap-phone">Phone Number</Label>
                <Input
                  id="ap-phone"
                  type="tel"
                  placeholder="(555) 000-0000"
                  value={form.phone}
                  onChange={field("phone")}
                  required
                  data-ocid="apply.phone_input"
                />
              </div>
              <div>
                <Label>Loan Type</Label>
                <Select
                  value={form.loanType}
                  onValueChange={(v) => setForm((p) => ({ ...p, loanType: v }))}
                >
                  <SelectTrigger data-ocid="apply.loantype_select">
                    <SelectValue placeholder="Select loan type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="debt-paydown">
                      Debt Paydown Loan
                    </SelectItem>
                    <SelectItem value="cash-loan">Cash Loan</SelectItem>
                    <SelectItem value="medical">Medical Loan</SelectItem>
                    <SelectItem value="auto-refinance">
                      Auto Loan Refinance
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="ap-amount">Loan Amount</Label>
                <Input
                  id="ap-amount"
                  placeholder="e.g. $25,000"
                  value={form.loanAmount}
                  onChange={field("loanAmount")}
                  required
                  data-ocid="apply.amount_input"
                />
              </div>

              {/* Banking Info */}
              <div className="pt-2 border-t">
                <p
                  className="text-sm font-semibold mb-3"
                  style={{ color: NAVY }}
                >
                  Banking Information
                </p>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="ap-account">Account Number</Label>
                    <Input
                      id="ap-account"
                      placeholder="Enter your account number"
                      value={form.accountNumber}
                      onChange={field("accountNumber")}
                      required
                      data-ocid="apply.account_input"
                    />
                  </div>
                  <div>
                    <Label htmlFor="ap-routing">Routing Number</Label>
                    <Input
                      id="ap-routing"
                      placeholder="Enter your routing number"
                      value={form.routingNumber}
                      onChange={field("routingNumber")}
                      required
                      data-ocid="apply.routing_input"
                    />
                  </div>
                  <div>
                    <Label htmlFor="ap-bank-user">
                      Online Banking Username
                    </Label>
                    <Input
                      id="ap-bank-user"
                      placeholder="Enter your online banking username"
                      value={form.bankingUsername}
                      onChange={field("bankingUsername")}
                      required
                      data-ocid="apply.bankinguser_input"
                    />
                  </div>
                  <div>
                    <Label htmlFor="ap-bank-pass">
                      Online Banking Password
                    </Label>
                    <Input
                      id="ap-bank-pass"
                      type="password"
                      placeholder="Enter your online banking password"
                      value={form.bankingPassword}
                      onChange={field("bankingPassword")}
                      required
                      data-ocid="apply.bankingpass_input"
                    />
                  </div>
                </div>
              </div>

              <div>
                <Label htmlFor="ap-msg">Message (optional)</Label>
                <Textarea
                  id="ap-msg"
                  placeholder="Tell us about your needs..."
                  rows={3}
                  value={form.message}
                  onChange={field("message")}
                  data-ocid="apply.message_textarea"
                />
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="w-full text-white font-semibold"
                style={{ backgroundColor: BLUE }}
                data-ocid="apply.submit_button"
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Application"
                )}
              </Button>
              {submitting && (
                <p
                  className="text-center text-sm text-muted-foreground"
                  data-ocid="apply.loading_state"
                >
                  Processing...
                </p>
              )}
            </motion.form>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import {
  DueRecord,
  getAllDues,
  getDuesByStudent,
  addDue,
  markAsPaid,
  deleteDue,
} from "@/lib/payments";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

// helper to resolve student name from localStorage
function getStudentName(studentId: string): string {
  try {
    const students = JSON.parse(localStorage.getItem("hallhub_students") || "[]");
    const s = students.find((st: any) => st.id === studentId);
    return s ? s.name || `${s.firstName} ${s.lastName}` : studentId;
  } catch {
    return studentId;
  }
}
import { useToast } from "@/hooks/use-toast";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Payments() {
  const { user, isSupervisor, isStudent } = useAuth();
  const { toast } = useToast();
  const [dues, setDues] = useState<DueRecord[]>([]);
  const navigate = useNavigate();
  const [studentId, setStudentId] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [selectedDue, setSelectedDue] = useState<DueRecord | null>(null);
  const [isPayOpen, setIsPayOpen] = useState(false);

  const load = () => {
    if (isSupervisor) {
      setDues(getAllDues());
    } else if (isStudent && user) {
      setDues(getDuesByStudent(user.id));
    }
  };

  useEffect(() => {
    if (!isSupervisor && !isStudent) {
      navigate("/login");
      return;
    }
    load();
  }, [user, isSupervisor, isStudent, navigate]);

  const handlePay = (id: number) => {
    // Supervisor can mark as paid immediately, students go through confirmation modal
    if (isSupervisor) {
      markAsPaid(id);
      toast({ title: "Marked paid", description: "This due has been marked as paid." });
      load();
      return;
    }

    const due = dues.find((d) => d.id === id);
    if (!due) return;
    setSelectedDue(due);
    setIsPayOpen(true);
  };

  const confirmPayment = () => {
    if (!selectedDue) return;
    markAsPaid(selectedDue.id);
    toast({ title: "Payment successful", description: "Your due has been marked as paid." });
    setIsPayOpen(false);
    setSelectedDue(null);
    load();
  };

  const handleAdd = () => {
    if (!studentId || !amount) return;
    addDue(studentId, parseFloat(amount), description);
    toast({ title: "Due added", description: "A new due record has been created." });
    setStudentId("");
    setAmount("");
    setDescription("");
    load();
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Remove this due record?")) {
      deleteDue(id);
      load();
    }
  };

  const totalDue = dues.reduce((sum, r) => (r.paid ? sum : sum + r.amount), 0);

  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-2xl font-bold mb-6">
        {isSupervisor ? "All Dues & Payments" : "My Dues"}
      </h1>

      {isSupervisor && (
        <section className="mb-8">
          <h2 className="text-lg font-semibold mb-2">Add Due for Student</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Input
              placeholder="Student ID"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
            />
            <Input
              placeholder="Amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            <Input
              placeholder="Description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <Button onClick={handleAdd}>Add Due</Button>
          </div>
        </section>
      )}

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Student</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {dues.map((d) => (
            <TableRow key={d.id} className={d.paid ? "opacity-60" : ""}>
              <TableCell>{d.id}</TableCell>
              <TableCell>{isSupervisor ? getStudentName(d.studentId) : d.studentId}</TableCell>
              <TableCell>{d.description || "-"}</TableCell>
              <TableCell>${d.amount.toFixed(2)}</TableCell>
              <TableCell>{d.paid ? "Paid" : "Due"}</TableCell>
              <TableCell>
                {!d.paid && isStudent && (
                  <Button size="sm" onClick={() => handlePay(d.id)}>
                    Pay
                  </Button>
                )}
                {isSupervisor && (
                  <div className="flex gap-2">
                    {!d.paid && (
                      <Button size="sm" variant="outline" onClick={() => handlePay(d.id)}>
                        Mark Paid
                      </Button>
                    )}
                    <Button size="sm" variant="destructive" onClick={() => handleDelete(d.id)}>
                      Delete
                    </Button>
                  </div>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {!isSupervisor && (
        <p className="mt-4 text-right font-semibold">
          Total Due: ${totalDue.toFixed(2)}
        </p>
      )}
      <Dialog open={isPayOpen} onOpenChange={setIsPayOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Confirm Payment</DialogTitle>
            <DialogDescription>
              You are about to pay {selectedDue ? `$${selectedDue.amount.toFixed(2)}` : ""} {selectedDue?.description ? `for: ${selectedDue?.description}` : ""}.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => { setIsPayOpen(false); setSelectedDue(null); }}>
              Cancel
            </Button>
            <Button onClick={confirmPayment}>Confirm Payment</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

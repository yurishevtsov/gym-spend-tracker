import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { MembershipConfig } from '@/lib/types';
import { DollarSign } from 'lucide-react';

interface EditModalProps {
  config: MembershipConfig;
  open: boolean;
  onClose: () => void;
  onSave: (config: MembershipConfig) => void;
}

export function EditModal({ config, open, onClose, onSave }: EditModalProps) {
  const [editConfig, setEditConfig] = useState<MembershipConfig>(config);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (open) {
      setEditConfig(config);
      setErrors({});
    }
  }, [open, config]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!editConfig.startDate) {
      newErrors.startDate = 'Start date is required';
    }
    if (!editConfig.monthlyAmount || editConfig.monthlyAmount <= 0) {
      newErrors.monthlyAmount = 'Valid monthly amount is required';
    }
    if (editConfig.hasAnnualFee) {
      if (!editConfig.annualFeeAmount || editConfig.annualFeeAmount <= 0) {
        newErrors.annualFeeAmount = 'Valid annual fee amount is required';
      }
      if (!editConfig.annualFeeBillingDate) {
        newErrors.annualFeeBillingDate = 'Annual fee billing date is required';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validate()) {
      onSave(editConfig);
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Configuration</DialogTitle>
          <DialogDescription>
            Update your membership billing details. Changes will recalculate your spending.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="edit-startDate">Membership Start Date</Label>
            <Input
              id="edit-startDate"
              type="date"
              value={editConfig.startDate}
              onChange={(e) => setEditConfig({ ...editConfig, startDate: e.target.value })}
              className={errors.startDate ? 'border-destructive' : ''}
              data-testid="input-edit-start-date"
            />
            {errors.startDate && (
              <p className="text-sm text-destructive">{errors.startDate}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-monthlyAmount">Monthly Amount ($)</Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="edit-monthlyAmount"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={editConfig.monthlyAmount || ''}
                onChange={(e) =>
                  setEditConfig({ ...editConfig, monthlyAmount: parseFloat(e.target.value) || 0 })
                }
                className={`pl-9 ${errors.monthlyAmount ? 'border-destructive' : ''}`}
                data-testid="input-edit-monthly-amount"
              />
            </div>
            {errors.monthlyAmount && (
              <p className="text-sm text-destructive">{errors.monthlyAmount}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-initialSessionCount">Initial Session Count</Label>
            <Input
              id="edit-initialSessionCount"
              type="number"
              min="0"
              step="1"
              placeholder="0"
              value={editConfig.initialSessionCount || ''}
              onChange={(e) =>
                setEditConfig({ ...editConfig, initialSessionCount: parseInt(e.target.value) || 0 })
              }
              data-testid="input-edit-initial-session-count"
            />
            <p className="text-sm text-muted-foreground">
              Sessions logged before using this tracker
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="edit-hasAnnualFee">Has Annual Fee</Label>
                <p className="text-sm text-muted-foreground">
                  Enable if there's a yearly charge
                </p>
              </div>
              <Switch
                id="edit-hasAnnualFee"
                checked={editConfig.hasAnnualFee}
                onCheckedChange={(checked) =>
                  setEditConfig({ ...editConfig, hasAnnualFee: checked })
                }
                data-testid="switch-edit-has-annual-fee"
              />
            </div>

            {editConfig.hasAnnualFee && (
              <div className="space-y-4 pl-4 border-l-2 border-muted">
                <div className="space-y-2">
                  <Label htmlFor="edit-annualFeeAmount">Annual Fee Amount ($)</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="edit-annualFeeAmount"
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                      value={editConfig.annualFeeAmount || ''}
                      onChange={(e) =>
                        setEditConfig({
                          ...editConfig,
                          annualFeeAmount: parseFloat(e.target.value) || 0,
                        })
                      }
                      className={`pl-9 ${errors.annualFeeAmount ? 'border-destructive' : ''}`}
                      data-testid="input-edit-annual-fee-amount"
                    />
                  </div>
                  {errors.annualFeeAmount && (
                    <p className="text-sm text-destructive">{errors.annualFeeAmount}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="edit-annualFeeBillingDate">Annual Fee Billing Date</Label>
                  <Input
                    id="edit-annualFeeBillingDate"
                    type="date"
                    value={editConfig.annualFeeBillingDate}
                    onChange={(e) =>
                      setEditConfig({ ...editConfig, annualFeeBillingDate: e.target.value })
                    }
                    className={errors.annualFeeBillingDate ? 'border-destructive' : ''}
                    data-testid="input-edit-annual-fee-date"
                  />
                  {errors.annualFeeBillingDate && (
                    <p className="text-sm text-destructive">{errors.annualFeeBillingDate}</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="ghost" onClick={onClose} data-testid="button-cancel-edit">
            Cancel
          </Button>
          <Button onClick={handleSave} data-testid="button-save-edit">
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

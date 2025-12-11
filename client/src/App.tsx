import { useState } from 'react';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { SetupWizard } from '@/components/setup-wizard';
import { Dashboard } from '@/components/dashboard';
import { EditModal } from '@/components/edit-modal';
import { useMembership } from '@/hooks/use-membership';
import { MembershipConfig } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

function App() {
  const { config, sessions, saveConfig, addSession, removeSession, clearData, isLoading } = useMembership();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isResetDialogOpen, setIsResetDialogOpen] = useState(false);
  const { toast } = useToast();

  const handleSetupComplete = (newConfig: MembershipConfig) => {
    saveConfig(newConfig);
    toast({
      title: 'Setup Complete',
      description: 'Your membership tracking is now active.',
    });
  };

  const handleSaveEdit = (updatedConfig: MembershipConfig) => {
    saveConfig(updatedConfig);
    toast({
      title: 'Settings Updated',
      description: 'Your configuration has been saved.',
    });
  };

  const handleAddSession = (date?: string) => {
    addSession(date);
    toast({
      title: 'Session Logged',
      description: 'Your session has been recorded.',
    });
  };

  const handleRemoveSession = (sessionId: string) => {
    removeSession(sessionId);
    toast({
      title: 'Session Removed',
      description: 'The session has been deleted.',
    });
  };

  const handleReset = () => {
    clearData();
    setIsResetDialogOpen(false);
    toast({
      title: 'Data Reset',
      description: 'All your tracking data has been cleared.',
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <TooltipProvider>
      <Toaster />
      
      {!config ? (
        <SetupWizard onComplete={handleSetupComplete} />
      ) : (
        <>
          <Dashboard
            config={config}
            sessions={sessions}
            onEdit={() => setIsEditOpen(true)}
            onReset={() => setIsResetDialogOpen(true)}
            onAddSession={handleAddSession}
            onRemoveSession={handleRemoveSession}
          />
          <EditModal
            config={config}
            open={isEditOpen}
            onClose={() => setIsEditOpen(false)}
            onSave={handleSaveEdit}
          />
        </>
      )}

      <AlertDialog open={isResetDialogOpen} onOpenChange={setIsResetDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reset All Data?</AlertDialogTitle>
            <AlertDialogDescription>
              This will delete your membership configuration, all sessions, and tracking data. You'll need to set up again. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-reset">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleReset}
              className="bg-destructive text-destructive-foreground"
              data-testid="button-confirm-reset"
            >
              Reset Everything
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </TooltipProvider>
  );
}

export default App;

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Bug, WifiOff } from "lucide-react";

const TestErrorComponent = () => {
  const [showError, setShowError] = useState(false);

  const triggerError = () => {
    // This will trigger the error boundary
    throw new Error("This is a test error to demonstrate error handling");
  };

  const simulateNetworkError = () => {
    // Simulate a network error
    fetch('/non-existent-endpoint')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network error simulated');
        }
      })
      .catch(error => {
        console.error('Network error:', error);
        alert('Network error simulated! Check console for details.');
      });
  };

  const simulateOffline = () => {
    // Simulate offline mode by triggering the offline event
    window.dispatchEvent(new Event('offline'));
    alert('Offline mode simulated! You should see the offline banner.');
  };

  if (showError) {
    throw new Error("Test error triggered by user");
  }

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bug className="h-5 w-5 text-orange-500" />
          Error Testing Panel
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-gray-600">
          Use these buttons to test the error handling system:
        </p>
        
        <div className="space-y-3">
          <Button
            onClick={triggerError}
            variant="destructive"
            className="w-full"
          >
            <AlertTriangle className="h-4 w-4 mr-2" />
            Trigger React Error
          </Button>
          
          <Button
            onClick={simulateNetworkError}
            variant="outline"
            className="w-full"
          >
            <WifiOff className="h-4 w-4 mr-2" />
            Simulate Network Error
          </Button>
          
          <Button
            onClick={simulateOffline}
            variant="outline"
            className="w-full"
          >
            <WifiOff className="h-4 w-4 mr-2" />
            Simulate Offline Mode
          </Button>
          
          <Button
            onClick={() => setShowError(true)}
            variant="outline"
            className="w-full"
          >
            <Bug className="h-4 w-4 mr-2" />
            Trigger State Error
          </Button>
        </div>
        
        <div className="text-xs text-gray-500 mt-4 p-3 bg-gray-50 rounded">
          <strong>Note:</strong> These are test functions to demonstrate error handling. 
          In production, you would remove this component.
        </div>
      </CardContent>
    </Card>
  );
};

export default TestErrorComponent; 
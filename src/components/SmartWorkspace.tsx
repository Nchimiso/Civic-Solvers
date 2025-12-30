import { ArrowLeft, CheckCircle2, Circle, Clock, FileText, Upload, Send, CheckCheck, AlertCircle } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Textarea } from "./ui/textarea";
import { Checkbox } from "./ui/checkbox";

interface SmartWorkspaceProps {
  project: any;
  onBack: () => void;
}

interface Reflection {
  id: number;
  content: string;
  timestamp: string;
}

interface UploadedFile {
  name: string;
  size: number;
  type: string;
  uploadDate: string;
  file: File;
}

export function SmartWorkspace({ project, onBack }: SmartWorkspaceProps) {
  const [reflectionText, setReflectionText] = useState("");
  const [peerFeedbackText, setPeerFeedbackText] = useState("");
  const [submittedReflections, setSubmittedReflections] = useState<Reflection[]>([]);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);

  const tasks = [
    { id: 1, title: "Conduct user research survey", status: "completed", dueDate: "Oct 14" },
    { id: 2, title: "Create initial wireframes", status: "completed", dueDate: "Oct 16" },
    { id: 3, title: "Design high-fidelity mockups", status: "in-progress", dueDate: "Oct 19" },
    { id: 4, title: "Midterm report milestone", status: "pending", dueDate: "Oct 22" },
    { id: 5, title: "Build component library", status: "pending", dueDate: "Nov 22" },
    { id: 6, title: "Final presentation prep", status: "pending", dueDate: "Dec 24" },
  ];

  const updates = [
    { id: 1, author: "Ed", role: "Student", date: "Oct 15, 2025", content: "Completed the user research phase! Surveyed 15 community members and identified key needs.", files: ["research-findings.pdf"] },
    { id: 2, author: "Angela", role: "Partner", date: "Oct 16, 2025", content: "Great work on the research! The insights about mobile-first design are spot-on. Looking forward to seeing the wireframes.", files: [] },
    { id: 3, author: "Ed", role: "Student", date: "Oct 17, 2025", content: "Sharing initial wireframes for review. Created flows for: homepage, event listing, volunteer registration, and garden plot info.", files: ["wireframes-v1.fig", "user-flows.pdf"] },
  ];

  const feedback = [
    { id: 1, deliverable: "User Research Report", status: "approved", partnerComment: "Excellent research! Very thorough analysis of our community's needs.", submittedDate: "Oct 15, 2025" },
    { id: 2, deliverable: "Initial Wireframes", status: "revision-requested", partnerComment: "Love the overall direction! Could we explore a different layout for the events page? Also, let's add a resources section to the main nav.", submittedDate: "Oct 17, 2025" },
  ];

  const handleSubmitReflection = () => {
    if (reflectionText.trim()) {
      const newReflection: Reflection = {
        id: Date.now(),
        content: reflectionText,
        timestamp: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }),
      };
      setSubmittedReflections([newReflection, ...submittedReflections]);
      setReflectionText("");
      alert('Reflection submitted successfully!');
    }
  };

  const handleSaveDraft = () => {
    if (reflectionText.trim()) {
      alert('Draft saved successfully!');
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const newFiles = Array.from(files).map(file => ({
        name: file.name,
        size: file.size,
        type: file.type,
        uploadDate: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        file: file, // Store the actual File object
      }));
      
      setUploadedFiles([...uploadedFiles, ...newFiles]);
      
      const fileNames = newFiles.map(f => f.name).join(', ');
      alert(`File(s) uploaded successfully: ${fileNames}`);
    }
    // Reset input so same file can be uploaded again
    event.target.value = '';
  };

  const handleDownload = (uploadedFile: UploadedFile) => {
    const url = URL.createObjectURL(uploadedFile.file);
    const a = document.createElement('a');
    a.href = url;
    a.download = uploadedFile.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const getFileIcon = (fileType: string) => {
    // Return appropriate color based on file type
    if (fileType.includes('pdf')) return 'text-[#14b8a6]';
    if (fileType.includes('image')) return 'text-[#8b5cf6]';
    if (fileType.includes('video')) return 'text-[#f97316]';
    if (fileType.includes('word') || fileType.includes('document')) return 'text-[#3b82f6]';
    return 'text-gray-500';
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button onClick={onBack} className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </button>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Project Summary */}
            <Card className="p-6 bg-card text-card-foreground">
              <h3 className="font-semibold mb-4">Project Summary</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Status</p>
                  <Badge className="bg-[#3b82f6] text-accent-foreground">In Progress</Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Progress</p>
                  <Progress value={65} className="h-2 mb-2" />
                  <p className="text-sm font-medium">65% Complete</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Due Date</p>
                  <p className="font-medium">Oct 20, 2025</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Time Left</p>
                  <p className="font-medium text-[#f97316]">8 days</p>
                </div>
              </div>
            </Card>

            {/* Goals */}
            <Card className="p-6 bg-card text-card-foreground">
              <h3 className="font-semibold mb-4">Success Metrics</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#10b981] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">User Research</p>
                    <p className="text-xs text-muted-foreground">15+ surveys completed</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#10b981] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Wireframes</p>
                    <p className="text-xs text-muted-foreground">5 key pages designed</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Circle className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Hi-Fi Mockups</p>
                    <p className="text-xs text-muted-foreground">Partner approval needed</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Circle className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Design System</p>
                    <p className="text-xs text-muted-foreground">Component library ready</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Weekly Check-in */}
            <Card className="p-6 bg-accent/5 border-2 border-accent/20 text-card-foreground">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-5 h-5 text-[#14b8a6]" aria-hidden="true"/>
                <h3 className="font-semibold">Weekly Check-in</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                Time for your progress update! Share what you've accomplished this week.
              </p>
              <Button className="w-full bg-[#14b8a6] hover:bg-[#14b8a6]/90 text-primary-foreground">
                Submit Update
              </Button>
            </Card>

            {/* Contact Information */}
            <Card className="p-6 bg-card text-card-foreground">
              <h3 className="font-semibold mb-4">Contact Information</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Partner</p>
                  <a 
                    href="mailto:angela@email.org" 
                    className="text-sm text-foreground hover:underline break-all"
                  >
                    angela@email.org
                  </a>
                </div>
                
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Instructor</p>
                  <a 
                    href="mailto:johnson@email.edu" 
                    className="text-sm text-foreground hover:underline break-all"
                  >
                    johnson@email.edu
                  </a>
                </div>
                
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Team Members</p>
                  <div className="space-y-2">
                    <div>
                      <a 
                        href="mailto:nur@email.edu" 
                        className="text-sm text-foreground hover:underline break-all"
                      >
                        nur@email.edu
                      </a>
                    </div>
                    <div>
                      <a 
                        href="mailto:farhan@email.edu" 
                        className="text-sm text-foreground hover:underline break-all"
                      >
                        farhan@email.edu
                      </a>
                    </div>
                    <div>
                      <a 
                        href="mailto:ed@email.edu" 
                        className="text-sm text-foreground hover:underline break-all"
                      >
                        ed@email.edu
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Project & Tabs */}
            <Card className="p-6 bg-card text-card-foreground">
              <div className="mb-6">
                <h1 className="text-2xl font-bold mb-2">{project.title}</h1>
                <p className="text-muted-foreground">{project.organization}</p>
              </div>

              <Tabs defaultValue="tasks" className="w-full" aria-label="Project workspace tabs">
                <TabsList className="mb-6">
                  <TabsTrigger value="tasks">Tasks</TabsTrigger>
                  <TabsTrigger value="updates">Updates</TabsTrigger>
                  <TabsTrigger value="feedback">Feedback</TabsTrigger>
                  <TabsTrigger value="files">Files</TabsTrigger>
                  <TabsTrigger value="reflection">Reflection</TabsTrigger>
                  <TabsTrigger value="peer-feedback">Peer Feedback</TabsTrigger>
                </TabsList>

                {/* Tasks Tab */}
                <TabsContent value="tasks">
                  <div className="space-y-3">
                    {tasks.map((task) => (
                      <div key={task.id} className={`p-4 border rounded-lg ${task.status === 'completed' ? 'bg-background' : 'bg-card'}`}>
                        <div className="flex items-start gap-3">
                          <Checkbox checked={task.status === 'completed'} className="mt-1" />
                          <div className="flex-1">
                            <p className={`font-medium ${task.status === 'completed' ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
                              {task.title}
                            </p>
                            <div className="flex items-center gap-4 mt-2">
                              <span className="text-sm text-muted-foreground">Due: {task.dueDate}</span>
                              {task.status === 'in-progress' && <Badge className="bg-[#3b82f6] text-accent-foreground">In Progress</Badge>}
                              {task.status === 'completed' && <Badge className="bg-[#10b981] text-success-foreground">Completed</Badge>}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Button className="w-full mt-6 bg-primary hover:bg-primary/90 text-primary-foreground">
                    Add New Task
                  </Button>
                </TabsContent>

                {/* Updates Tab */}
                <TabsContent value="updates">
                  <div className="space-y-6">
                    {updates.map((update) => (
                      <div key={update.id} className="border-l-4 border-[#14b8a6] pl-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="font-medium">{update.author}</p>
                            <p className="text-sm text-primary">{update.role} • {update.date}</p>
                          </div>
                        </div>
                        <p className="text-foreground mb-3">{update.content}</p>
                        {update.files.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {update.files.map((file) => (
                              <div 
                                key={file}
                                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm"
                              >
                                <FileText className="w-4 h-4 text-gray-500" />
                                <span>{file}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}

                    <Card className="p-4 bg-[#14b8a6]/5">
                      <h4 className="font-medium mb-3">Post an Update</h4>
                      <Textarea 
                        placeholder="Share your progress, ask questions, or provide updates..."
                        className="mb-3"
                        rows={4}
                      />
                      <div className="flex items-center justify-between">
                        <div>
                          <input
                            type="file"
                            id="update-file-upload"
                            className="hidden"
                            onChange={handleFileUpload}
                            multiple
                            accept="*/*"
                          />
                          <label htmlFor="update-file-upload">
                            <Button 
                              className="bg-primary hover:bg-primary/90 text-primary-foreground" 
                              size="sm"
                              type="button"
                              onClick={() => document.getElementById('update-file-upload')?.click()}
                            >
                              <Upload className="w-4 h-4 mr-2" />
                              Attach File
                            </Button>
                          </label>
                        </div>
                        <Button size="sm" className="bg-[#14b8a6] hover:bg-[#14b8a6]/90">
                          <Send className="w-4 h-4 mr-2" />
                          Post Update
                        </Button>
                      </div>
                    </Card>
                  </div>
                </TabsContent>

                {/* Feedback Tab */}
                <TabsContent value="feedback">
                  <div className="space-y-4">
                    {feedback.map((item) => (
                      <Card key={item.id} className={`p-6 ${
                        item.status === 'approved' ? 'border-[#10b981] bg-[#10b981]/5' : 'border-[#f97316] bg-[#f97316]/5'
                      }`}>
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h4 className="font-semibold mb-1">{item.deliverable}</h4>
                            <p className="text-sm text-primary">Submitted {item.submittedDate}</p>
                          </div>
                          {item.status === 'approved' ? (
                            <Badge className="bg-[#10b981]">
                              <CheckCheck className="w-3 h-3 mr-1" aria-hidden="true"/>
                              Approved
                            </Badge>
                          ) : (
                            <Badge className="bg-[#f97316]">
                              <AlertCircle className="w-3 h-3 mr-1" />
                              Revision Requested
                            </Badge>
                          )}
                        </div>
                        <div className="p-4 bg-white rounded-lg">
                          <p className="text-sm font-medium text-gray-600 mb-2">Partner Feedback:</p>
                          <p className="text-gray-700">{item.partnerComment}</p>
                        </div>
                        {item.status === 'revision-requested' && (
                          <>
                            <input
                              type="file"
                              id={`revision-upload-${item.id}`}
                              className="hidden"
                              onChange={handleFileUpload}
                              multiple
                              accept="*/*"
                            />
                            <Button 
                              className="mt-4 bg-[#14b8a6] hover:bg-[#14b8a6]/90"
                              onClick={() => document.getElementById(`revision-upload-${item.id}`)?.click()}
                            >
                              Upload Revision
                            </Button>
                          </>
                        )}
                      </Card>
                    ))}

                    <Card className="p-6 border-2 border-dashed">
                      <div className="text-center">
                        <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                        <h4 className="font-medium mb-2">Submit Deliverable for Review</h4>
                        <p className="text-sm text-primary mb-4">
                          Upload your work to get feedback from your partner
                        </p>
                        <input
                          type="file"
                          id="deliverable-upload"
                          className="hidden"
                          onChange={handleFileUpload}
                          multiple
                          accept="*/*"
                        />
                        <Button 
                          className="bg-[#14b8a6] hover:bg-[#14b8a6]/90"
                          onClick={() => document.getElementById('deliverable-upload')?.click()}
                        >
                          Upload Deliverable
                        </Button>
                      </div>
                    </Card>
                  </div>
                </TabsContent>

                {/* Files Tab */}
                <TabsContent value="files">
                  <div className="space-y-3">
                    <div className="p-4 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#14b8a6]/10 rounded-lg flex items-center justify-center">
                          <FileText className="w-5 h-5 text-[#14b8a6]" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">Project Brief.pdf</p>
                          <p className="text-sm text-primary">Uploaded by Nur • Oct 10</p>
                        </div>
                        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" variant="ghost" size="sm">Download</Button>
                      </div>
                    </div>

                    <div className="p-4 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#3b82f6]/10 rounded-lg flex items-center justify-center">
                          <FileText className="w-5 h-5 text-[#3b82f6]" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">research-findings.pdf</p>
                          <p className="text-sm text-foreground">Uploaded by Ed • Oct 15</p>
                        </div>
                        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" variant="ghost" size="sm">Download</Button>
                      </div>
                    </div>

                    <div className="p-4 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#8b5cf6]/10 rounded-lg flex items-center justify-center">
                          <FileText className="w-5 h-5 text-[#8b5cf6]" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">wireframes-v1.fig</p>
                          <p className="text-sm text-primary">Uploaded by Ed • Oct 17</p>
                        </div>
                        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" variant="ghost" size="sm">Download</Button>
                      </div>
                    </div>

                    {/* Display uploaded files */}
                    {uploadedFiles.map((file, index) => (
                      <div key={index} className="p-4 border rounded-lg hover:bg-gray-50 transition-colors bg-green-50">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            file.type.includes('pdf') ? 'bg-[#14b8a6]/10' :
                            file.type.includes('image') ? 'bg-[#8b5cf6]/10' :
                            file.type.includes('video') ? 'bg-[#f97316]/10' :
                            'bg-[#3b82f6]/10'
                          }`}>
                            <FileText className={`w-5 h-5 ${getFileIcon(file.type)}`} />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium">{file.name}</p>
                            <p className="text-sm text-primary">
                              {formatFileSize(file.size)} • Uploaded on {file.uploadDate}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className="bg-[#10b981] text-white">New</Badge>
                            <Button 
                              className="bg-primary hover:bg-primary/90 text-primary-foreground" 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleDownload(file)}
                            >
                              Download
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}

                    <Card className="p-6 border-2 border-dashed mt-6">
                      <div className="text-center">
                        <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                        <h4 className="font-medium mb-2">Upload Files</h4>
                        <p className="text-sm text-primary mb-4">
                          Share documents, designs, or other project files
                        </p>
                        <input
                          type="file"
                          id="files-tab-upload"
                          className="hidden"
                          onChange={handleFileUpload}
                          multiple
                          accept="*/*"
                        />
                        <Button 
                          className="bg-primary hover:bg-primary/90 text-primary-foreground"
                          onClick={() => document.getElementById('files-tab-upload')?.click()}
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          Choose Files
                        </Button>
                      </div>
                    </Card>
                  </div>
                </TabsContent>

                {/* Reflection Tab */}
                <TabsContent value="reflection">
                  <Card className="p-6">
                    <div className="mb-6">
                      <h3 className="text-xl font-bold mb-2">Self Reflection</h3>
                      <p className="text-sm text-primary">Take time to reflect on your learning and growth</p>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h4 className="font-semibold mb-4 text-primary">Reflection Guidelines</h4>
                        <div className="space-y-3 text">
                          <div className="pl-4 border-l-2 border-gray-300">
                            <p className="font-medium mb-1">What skills have you developed?</p>
                            <p className="text-sm text-gray-500">Think about technical skills, soft skills, and problem-solving abilities you've gained.</p>
                          </div>
                          
                          <div className="pl-4 border-l-2 border-gray-300">
                            <p className="font-medium mb-1">What challenges did you overcome?</p>
                            <p className="text-sm text-gray-500">Reflect on difficulties you faced and how you worked through them.</p>
                          </div>
                          
                          <div className="pl-4 border-l-2 border-gray-300">
                            <p className="font-medium mb-1">What would you do differently next time?</p>
                            <p className="text-sm text-gray-500">Consider lessons learned and how you can apply them to future projects.</p>
                          </div>
                          
                          <div className="pl-4 border-l-2 border-gray-300">
                            <p className="font-medium mb-1">How has this project impacted the community?</p>
                            <p className="text-sm text-gray-500">Think about the real-world value and impact of your work.</p>
                          </div>
                          
                          <div className="pl-4 border-l-2 border-gray-300">
                            <p className="font-medium mb-1">What are you most proud of?</p>
                            <p className="text-sm text-gray-500">Celebrate your accomplishments and highlight your best work.</p>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t">
                        <label className="block text-sm font-medium text-primary mb-2">
                          Your Reflection
                        </label>
                        <Textarea 
                          placeholder="Write your self-reflection here ...."
                          className="min-h-[200px] mb-4"
                          rows={8}
                          value={reflectionText}
                          onChange={(e) => setReflectionText(e.target.value)}
                        />
                        <div className="flex justify-end gap-3">
                          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" onClick={handleSaveDraft}>
                            Save Draft
                          </Button>
                          <Button 
                            className="bg-[#14b8a6] hover:bg-[#14b8a6]/90"
                            onClick={handleSubmitReflection}
                          >
                            Submit Reflection
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>

                  {/* Submitted Reflections */}
                  {submittedReflections.length > 0 && (
                    <div className="mt-6">
                      <h4 className="font-semibold mb-4 text-primary">Previous Reflections</h4>
                      <div className="space-y-4">
                        {submittedReflections.map((reflection) => (
                          <Card key={reflection.id} className="p-6 bg-gray-50">
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-gray-500" />
                                <span className="text-sm text-gray-600">{reflection.timestamp}</span>
                              </div>
                              <Badge variant="outline" className="text-xs bg-primary text-primary-foreground">Submitted</Badge>
                            </div>
                            <p className="text-gray-700 whitespace-pre-wrap">{reflection.content}</p>
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}
                </TabsContent>

                {/* Peer Feedback Tab */}
                <TabsContent value="peer-feedback">
                  <Card className="p-6">
                    <div className="mb-6">
                      <h3 className="text-xl font-bold mb-2">Peer Feedback</h3>
                      <p className="text-sm text-primary">Take time to reflect on your teammates learning and assess their contributions.</p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-4 text-primary">Reflection Guidelines</h4>
                        <div className="space-y-3 text">
                          <div className="pl-4 border-l-2 border-gray-300">
                            <p className="font-medium mb-1">What sort of challenges did you face working with your teammates?</p>
                            <p className="text-sm text-gray-500">Feel free to mention specific teammates but detail why exactly they caused a significant challenge.</p>
                          </div>
                          
                          <div className="pl-4 border-l-2 border-gray-300">
                            <p className="font-medium mb-1">What sort of successes did you face working with your teammates?</p>
                            <p className="text-sm text-gray-500">Feel free to mention specific teammates but detail why exactly they caused group success.</p>
                          </div>
                          
                          <div className="pl-4 border-l-2 border-gray-300">
                            <p className="font-medium mb-1">Do you belive each member has contributed somewhat equally to the project thus far?</p>
                            <p className="text-sm text-gray-500">Pay attention to what stage you are at in the project if some members havent contributed much thus far and it is still early days consider this fact.</p>
                          </div>
                          
                        
                        </div>
                      </div>

                      <div className="pt-4 border-t">
                        <label className="block text-sm font-medium text-primary mb-2">
                          Your Reflection
                        </label>
                        <Textarea 
                          placeholder="Write your self-reflection here ...."
                          className="min-h-[200px] mb-4"
                          rows={8}
                          value={peerFeedbackText}
                          onChange={(e) => setPeerFeedbackText(e.target.value)}
                        />
                        <div className="flex justify-end gap-3">
                          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" 
                                onClick={() => {
                                  const encoded = encodeURIComponent(peerFeedbackText);
                                  const googleFormURL = `https://docs.google.com/forms/d/e/1FAIpQLScq-R0fBWNqfqiVKCnVDGAOgfz8e-904lzwb-KG1MyRIFQDmA/viewform?usp=pp_url&entry.88396589=${encoded}`;
                                  window.open(googleFormURL, "_blank");
                                }}
                          >
                          Submit Feedback
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                </TabsContent>
              </Tabs>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

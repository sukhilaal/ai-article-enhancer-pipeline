
export interface Article {
  id: string;
  title: string;
  content: string;
  status: 'draft' | 'published';
  createdAt: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export type ProcessStep = 
  | 'idle' 
  | 'fetching_laravel' 
  | 'searching_google' 
  | 'analyzing_content' 
  | 'rewriting' 
  | 'publishing' 
  | 'completed'
  | 'error';

export interface WorkflowState {
  step: ProcessStep;
  originalArticle: Article | null;
  refinedArticle: Partial<Article> | null;
  references: GroundingSource[];
  error?: string;
}

// So we use template pattern when we know waht order does our software behave.
// So we can extend this as a template so others can override the default behaviour of the steps.
// We use this for creating a life cycle.

// Abstract base class
abstract class DocumentProcessor {
  // Template method - final to prevent override
  public processDocument(content: string): ProcessedDocument {
    console.log('Starting document processing pipeline...');

    const loaded = this.loadDocument(content);
    const processed = this.processContent(loaded);
    const validated = this.validate(processed);

    // Hook method - optional
    this.beforeSave(validated);

    const saved = this.save(validated);

    // Hook method - optional
    this.afterSave(saved);

    return saved;
  }

  // Concrete method with default implementation
  protected loadDocument(content: string): string {
    console.log('Loading document...');
    return content;
  }

  // Abstract methods - must be implemented
  protected abstract processContent(content: string): string;

  protected abstract validate(content: string): string;

  protected abstract save(content: string): ProcessedDocument;

  // Hook methods - optional overrides
  protected beforeSave(content: string): void {
    // Default: do nothing
  }

  protected afterSave(doc: ProcessedDocument): void {
    // Default: do nothing
  }
}

interface ProcessedDocument {
  id: string;
  content: string;
  processedAt: number;
  type: string;
}


// Concrete implementation for Markdown
class MarkdownProcessor extends DocumentProcessor {
  protected processContent(content: string): string {
    console.log('Converting Markdown to HTML...');
    // Simplified markdown processing
    return content
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>');
  }

  protected validate(content: string): string {
    console.log('Validating HTML output...');
    if (!content.includes('<strong>') && !content.includes('<em>')) {
      console.warn('No formatting detected');
    }
    return content;
  }

  protected save(content: string): ProcessedDocument {
    return {
      id: `md-${Date.now()}`,
      content,
      processedAt: Date.now(),
      type: 'markdown'
    };
  }

  protected beforeSave(content: string): void {
    console.log('Pre-save: Adding metadata...');
  }
}


// Concrete implementation for Plain Text
class TextProcessor extends DocumentProcessor {
  protected processContent(content: string): string {
    console.log('Sanitizing text...');
    return content.trim().replace(/\s+/g, ' ');
  }

  protected validate(content: string): string {
    console.log('Validating text length...');
    if (content.length > 10000) {
      throw new Error('Text too long');
    }
    return content;
  }

  protected save(content: string): ProcessedDocument {
    return {
      id: `txt-${Date.now()}`,
      content,
      processedAt: Date.now(),
      type: 'text'
    };
  }

  protected afterSave(doc: ProcessedDocument): void {
    console.log(`Saved document with ID: ${doc.id}`);
  }
}


// Usage
const mdProcessor = new MarkdownProcessor();
const doc1 = mdProcessor.processDocument('This is **bold** and *italic*');
const txtProcessor = new TextProcessor();
const doc2 = txtProcessor.processDocument('  Just    some   text  ');
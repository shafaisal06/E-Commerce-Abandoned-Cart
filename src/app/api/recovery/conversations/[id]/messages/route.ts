import { NextRequest, NextResponse } from 'next/server';
import { RecoveryService } from '@/services/recovery.service';

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const { role, content, metadata } = body;

    if (!role || !content) {
      return NextResponse.json(
        { success: false, error: 'Role and content are required' },
        { status: 400 }
      );
    }

    const message = await RecoveryService.addMessageToConversation(
      params.id,
      role,
      content,
      metadata
    );

    return NextResponse.json({ success: true, message }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to add conversation message' },
      { status: 500 }
    );
  }
}

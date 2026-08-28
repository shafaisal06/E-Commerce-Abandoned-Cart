import { NextRequest, NextResponse } from 'next/server';
import { RecoveryService } from '@/services/recovery.service';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const attempt = await RecoveryService.getAttemptById(params.id);
    if (!attempt) {
      return NextResponse.json({ success: false, error: 'Recovery attempt not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, attempt });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch recovery attempt' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const { status, outcome, notes } = body;

    if (!status) {
      return NextResponse.json(
        { success: false, error: 'Status is required' },
        { status: 400 }
      );
    }

    const updated = await RecoveryService.updateAttemptStatus(params.id, {
      status,
      outcome,
      notes,
    });

    return NextResponse.json({ success: true, attempt: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to update recovery attempt' },
      { status: 500 }
    );
  }
}

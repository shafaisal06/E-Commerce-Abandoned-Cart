import { NextRequest, NextResponse } from 'next/server';
import { CustomerService } from '@/services/customer.service';
import { EventService } from '@/services/event.service';

export async function GET() {
  try {
    const customers = await CustomerService.getAllCustomers();
    return NextResponse.json({ success: true, count: customers.length, customers });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch customers' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, sessionId, cartId } = body;

    if (!name || !email) {
      return NextResponse.json(
        { success: false, error: 'Name and email are required' },
        { status: 400 }
      );
    }

    const customer = await CustomerService.upsertCustomer({ name, email, phone });

    // Track CUSTOMER_INFORMATION_ENTERED event
    await EventService.logEvent({
      customerId: customer.id,
      sessionId: sessionId || null,
      cartId: cartId || null,
      type: 'CUSTOMER_INFORMATION_ENTERED',
      metadata: { name: customer.name, email: customer.email, phone: customer.phone },
    });

    return NextResponse.json({ success: true, customer }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to save customer' },
      { status: 500 }
    );
  }
}

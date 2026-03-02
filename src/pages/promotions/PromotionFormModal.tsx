import { useEffect } from 'react';
import {
  Modal,
  Form,
  Input,
  Select,
  DatePicker,
  Switch,
  Button,
  InputNumber,
  Space,
  Typography,
  Card,
  message,
  Spin,
} from 'antd';
import { PlusOutlined, MinusCircleOutlined } from '@ant-design/icons';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { promotionsService } from '../../services/promotions.service';
import type { CreatePromotionPayload } from '../../services/promotions.service';
import dayjs from 'dayjs';

const { RangePicker } = DatePicker;

const DAYS_OF_WEEK = [
  { label: 'Any Day', value: '' },
  { label: 'Monday', value: 'monday' },
  { label: 'Tuesday', value: 'tuesday' },
  { label: 'Wednesday', value: 'wednesday' },
  { label: 'Thursday', value: 'thursday' },
  { label: 'Friday', value: 'friday' },
  { label: 'Saturday', value: 'saturday' },
  { label: 'Sunday', value: 'sunday' },
];

interface PromotionFormModalProps {
  open: boolean;
  promotionId?: string;
  onClose: () => void;
  onSuccess: () => void;
}

export function PromotionFormModal({ open, promotionId, onClose, onSuccess }: PromotionFormModalProps) {
  const isEdit = Boolean(promotionId);
  const queryClient = useQueryClient();
  const [form] = Form.useForm();
  const promotionType = Form.useWatch('type', form);

  const { data: existing, isLoading: loadingExisting } = useQuery({
    queryKey: ['promotion', promotionId],
    queryFn: () => promotionsService.getPromotion(promotionId!),
    enabled: isEdit && open,
  });

  useEffect(() => {
    if (!open) {
      form.resetFields();
      return;
    }
    if (existing?.data) {
      const promo = existing.data;
      form.setFieldsValue({
        name: promo.name,
        description: promo.description,
        type: promo.type,
        dateRange: [dayjs(promo.startDate), dayjs(promo.endDate)],
        isActive: promo.isActive,
        rules: promo.rules.map((r) => ({
          minSpend: Number(r.minSpend),
          pointsAwarded: r.pointsAwarded,
          multiplier: r.multiplier,
          dayOfWeek: r.dayOfWeek || '',
        })),
      });
    }
  }, [existing, form, open]);

  const createMutation = useMutation({
    mutationFn: (payload: CreatePromotionPayload) => promotionsService.createPromotion(payload),
    onSuccess: () => {
      message.success('Promotion created');
      queryClient.invalidateQueries({ queryKey: ['promotions'] });
      onSuccess();
    },
    onError: () => {
      message.error('Failed to create promotion');
    },
  });

  const updateMutation = useMutation({
    mutationFn: (payload: Partial<CreatePromotionPayload>) =>
      promotionsService.updatePromotion(promotionId!, payload),
    onSuccess: () => {
      message.success('Promotion updated');
      queryClient.invalidateQueries({ queryKey: ['promotions'] });
      onSuccess();
    },
    onError: () => {
      message.error('Failed to update promotion');
    },
  });

  const onFinish = (values: Record<string, unknown>) => {
    const [startDate, endDate] = values.dateRange as [dayjs.Dayjs, dayjs.Dayjs];
    const rules = (values.rules as Record<string, unknown>[]).map((rule) => ({
      minSpend: (rule.minSpend as number) || 0,
      pointsAwarded: (rule.pointsAwarded as number) || 0,
      multiplier: (rule.multiplier as number) || 1.0,
      dayOfWeek: (rule.dayOfWeek as string) || undefined,
    }));

    const payload: CreatePromotionPayload = {
      name: values.name as string,
      description: (values.description as string) || undefined,
      type: values.type as 'standard' | 'multiplier' | 'bonus',
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      isActive: (values.isActive as boolean) ?? true,
      rules,
    };

    if (isEdit) {
      updateMutation.mutate(payload);
    } else {
      createMutation.mutate(payload);
    }
  };

  return (
    <Modal
      title={isEdit ? 'Edit Promotion' : 'Create Promotion'}
      open={open}
      onCancel={onClose}
      width={720}
      destroyOnClose
      footer={null}
    >
      <div style={{ maxHeight: '70vh', overflowY: 'auto', padding: '8px 0' }}>
        {isEdit && loadingExisting ? (
          <div style={{ textAlign: 'center', padding: 48 }}>
            <Spin size="large" />
          </div>
        ) : (
          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            initialValues={{ isActive: true, type: 'multiplier', rules: [{}] }}
          >
            <Form.Item
              name="name"
              label="Name"
              rules={[{ required: true, message: 'Name is required' }, { max: 255 }]}
            >
              <Input placeholder="e.g. 2x Weekend Bonus" />
            </Form.Item>

            <Form.Item name="description" label="Description">
              <Input.TextArea rows={3} placeholder="Describe the promotion..." />
            </Form.Item>

            <Space size="large" wrap>
              <Form.Item name="type" label="Type" rules={[{ required: true }]}>
                <Select style={{ width: 200 }}>
                  <Select.Option value="multiplier">Multiplier</Select.Option>
                  <Select.Option value="bonus">Bonus</Select.Option>
                  <Select.Option value="standard">Standard</Select.Option>
                </Select>
              </Form.Item>

              <Form.Item
                name="dateRange"
                label="Date Range"
                rules={[{ required: true, message: 'Date range is required' }]}
              >
                <RangePicker showTime />
              </Form.Item>

              <Form.Item name="isActive" label="Active" valuePropName="checked">
                <Switch />
              </Form.Item>
            </Space>

            <Typography.Title level={5} style={{ marginTop: 16 }}>Rules</Typography.Title>

            <Form.List
              name="rules"
              rules={[{
                validator: async (_, rules) => {
                  if (!rules || rules.length < 1) throw new Error('At least one rule is required');
                },
              }]}
            >
              {(fields, { add, remove }, { errors }) => (
                <>
                  {fields.map(({ key, name, ...restField }) => (
                    <Card
                      key={key}
                      size="small"
                      style={{ marginBottom: 12 }}
                      extra={
                        fields.length > 1 ? (
                          <MinusCircleOutlined
                            style={{ color: 'red' }}
                            onClick={() => remove(name)}
                          />
                        ) : null
                      }
                    >
                      <Space size="middle" wrap>
                        <Form.Item
                          {...restField}
                          name={[name, 'minSpend']}
                          label="Min Spend (PHP)"
                        >
                          <InputNumber min={0} precision={2} placeholder="0.00" />
                        </Form.Item>

                        {promotionType === 'multiplier' && (
                          <Form.Item
                            {...restField}
                            name={[name, 'multiplier']}
                            label="Multiplier"
                            rules={[{ required: true, message: 'Required' }]}
                          >
                            <InputNumber min={0.01} step={0.5} placeholder="2.0" />
                          </Form.Item>
                        )}

                        {(promotionType === 'bonus' || promotionType === 'standard') && (
                          <Form.Item
                            {...restField}
                            name={[name, 'pointsAwarded']}
                            label="Points Awarded"
                            rules={[{ required: true, message: 'Required' }]}
                          >
                            <InputNumber min={0} placeholder="50" />
                          </Form.Item>
                        )}

                        <Form.Item
                          {...restField}
                          name={[name, 'dayOfWeek']}
                          label="Day of Week"
                        >
                          <Select
                            style={{ width: 140 }}
                            placeholder="Any Day"
                            allowClear
                            options={DAYS_OF_WEEK}
                          />
                        </Form.Item>
                      </Space>
                    </Card>
                  ))}

                  <Form.Item>
                    <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                      Add Rule
                    </Button>
                    <Form.ErrorList errors={errors} />
                  </Form.Item>
                </>
              )}
            </Form.List>

            <Form.Item style={{ marginTop: 24, marginBottom: 0 }}>
              <Space>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={createMutation.isPending || updateMutation.isPending}
                >
                  {isEdit ? 'Update Promotion' : 'Create Promotion'}
                </Button>
                <Button onClick={onClose}>Cancel</Button>
              </Space>
            </Form.Item>
          </Form>
        )}
      </div>
    </Modal>
  );
}

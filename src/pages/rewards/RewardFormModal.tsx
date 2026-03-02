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
  message,
  Spin,
} from 'antd';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { rewardsService } from '../../services/rewards.service';
import type { CreateRewardPayload } from '../../services/rewards.service';
import dayjs from 'dayjs';

const { RangePicker } = DatePicker;

interface RewardFormModalProps {
  open: boolean;
  rewardId?: string;
  onClose: () => void;
  onSuccess: () => void;
}

export function RewardFormModal({ open, rewardId, onClose, onSuccess }: RewardFormModalProps) {
  const isEdit = Boolean(rewardId);
  const queryClient = useQueryClient();
  const [form] = Form.useForm();

  const { data: existing, isLoading: loadingExisting } = useQuery({
    queryKey: ['reward', rewardId],
    queryFn: () => rewardsService.getReward(rewardId!),
    enabled: isEdit && open,
  });

  useEffect(() => {
    if (!open) {
      form.resetFields();
      return;
    }
    if (existing?.data) {
      const reward = existing.data;
      form.setFieldsValue({
        name: reward.name,
        description: reward.description,
        type: reward.type,
        pointsCost: reward.pointsCost,
        stockLimit: reward.stockLimit,
        dateRange: [dayjs(reward.validFrom), dayjs(reward.validUntil)],
        isActive: reward.isActive,
      });
    }
  }, [existing, form, open]);

  const createMutation = useMutation({
    mutationFn: (payload: CreateRewardPayload) => rewardsService.createReward(payload),
    onSuccess: () => {
      message.success('Reward created');
      queryClient.invalidateQueries({ queryKey: ['rewards'] });
      onSuccess();
    },
    onError: () => {
      message.error('Failed to create reward');
    },
  });

  const updateMutation = useMutation({
    mutationFn: (payload: Partial<CreateRewardPayload>) =>
      rewardsService.updateReward(rewardId!, payload),
    onSuccess: () => {
      message.success('Reward updated');
      queryClient.invalidateQueries({ queryKey: ['rewards'] });
      onSuccess();
    },
    onError: () => {
      message.error('Failed to update reward');
    },
  });

  const onFinish = (values: Record<string, unknown>) => {
    const [validFrom, validUntil] = values.dateRange as [dayjs.Dayjs, dayjs.Dayjs];

    const payload: CreateRewardPayload = {
      name: values.name as string,
      description: (values.description as string) || undefined,
      type: values.type as 'free_item' | 'discount' | 'voucher',
      pointsCost: values.pointsCost as number,
      stockLimit: (values.stockLimit as number) || undefined,
      validFrom: validFrom.toISOString(),
      validUntil: validUntil.toISOString(),
      isActive: (values.isActive as boolean) ?? true,
    };

    if (isEdit) {
      updateMutation.mutate(payload);
    } else {
      createMutation.mutate(payload);
    }
  };

  return (
    <Modal
      title={isEdit ? 'Edit Reward' : 'Create Reward'}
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
            initialValues={{ isActive: true, type: 'free_item' }}
          >
            <Form.Item
              name="name"
              label="Name"
              rules={[{ required: true, message: 'Name is required' }, { max: 255 }]}
            >
              <Input placeholder="e.g. Free Chicken Inasal" />
            </Form.Item>

            <Form.Item name="description" label="Description">
              <Input.TextArea rows={3} placeholder="Describe the reward..." />
            </Form.Item>

            <Space size="large" wrap>
              <Form.Item name="type" label="Type" rules={[{ required: true }]}>
                <Select style={{ width: 200 }}>
                  <Select.Option value="free_item">Free Item</Select.Option>
                  <Select.Option value="discount">Discount</Select.Option>
                  <Select.Option value="voucher">Voucher</Select.Option>
                </Select>
              </Form.Item>

              <Form.Item
                name="pointsCost"
                label="Points Cost"
                rules={[{ required: true, message: 'Points cost is required' }]}
              >
                <InputNumber min={1} placeholder="100" style={{ width: 160 }} />
              </Form.Item>

              <Form.Item name="stockLimit" label="Stock Limit">
                <InputNumber min={1} placeholder="Unlimited" style={{ width: 160 }} />
              </Form.Item>
            </Space>

            <Space size="large" wrap>
              <Form.Item
                name="dateRange"
                label="Valid Date Range"
                rules={[{ required: true, message: 'Date range is required' }]}
              >
                <RangePicker showTime />
              </Form.Item>

              <Form.Item name="isActive" label="Active" valuePropName="checked">
                <Switch />
              </Form.Item>
            </Space>

            <Form.Item style={{ marginTop: 24, marginBottom: 0 }}>
              <Space>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={createMutation.isPending || updateMutation.isPending}
                >
                  {isEdit ? 'Update Reward' : 'Create Reward'}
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

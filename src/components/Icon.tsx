import React from 'react';
import * as HIcons from '@heroicons/react/24/outline';

interface IconProps {
  name: string;
  className?: string;
}

// Map string names to HeroIcon components
const iconMap: { [key: string]: React.ComponentType<React.SVGProps<SVGSVGElement>> } = {
  'leaf': HIcons.LeafIcon,
  'wrench-screwdriver': HIcons.WrenchScrewdriverIcon,
  'currency-dollar': HIcons.CurrencyDollarIcon,
  'archive-box': HIcons.ArchiveBoxIcon,
  'truck': HIcons.TruckIcon,
  'building-office-2': HIcons.BuildingOffice2Icon,
  'chart-pie': HIcons.ChartPieIcon,
  'document-text': HIcons.DocumentTextIcon,
  'cog-6-tooth': HIcons.Cog6ToothIcon,
  'arrow-left-on-rectangle': HIcons.ArrowLeftOnRectangleIcon,
  'plus': HIcons.PlusIcon,
  'arrow-trending-up': HIcons.ArrowTrendingUpIcon,
  'arrow-trending-down': HIcons.ArrowTrendingDownIcon,
  'banknotes': HIcons.BanknotesIcon,
  'receipt-percent': HIcons.ReceiptPercentIcon,
  'pencil-square': HIcons.PencilSquareIcon,
  'trash': HIcons.TrashIcon,
  'arrow-left': HIcons.ArrowLeftIcon,
  'check-circle': HIcons.CheckCircleIcon,
  'exclamation-circle': HIcons.ExclamationCircleIcon,
  'x-mark': HIcons.XMarkIcon,
  'document-arrow-down': HIcons.DocumentArrowDownIcon,
  'sun': HIcons.SunIcon,
  'moon': HIcons.MoonIcon,
};

const Icon: React.FC<IconProps> = ({ name, className = 'w-6 h-6' }) => {
  const HeroIcon = iconMap[name];

  if (!HeroIcon) {
    // Return a fallback icon or null
    return <HIcons.QuestionMarkCircleIcon className={className} aria-label={`Icon not found: ${name}`} />;
  }

  return <HeroIcon className={className} />;
};

export default Icon;
